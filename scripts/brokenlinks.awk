# THIS SCRIPT IS INTENDED TO BE CALLED BY BROKENLINKS.SH ONLY
# analyses the curl headers (and sometimes the content) and writes to stdout (redirected to the outfile)
# result 8 fields: link status proto msg location ok_h redir ok, delimited by tab, null='\N'
#-----------------------------------------------------------------------------------------------------
# implements the H and C rules of claude/female-pressure-linkcheck-rules-catalog.md.
# the api rules (A) decide first and this script never sees those links - rule C1.
#-----------------------------------------------------------------------------------------------------
# variables that must be provided via -v:
#	link		- the link read from the copyfile
#	link_sm		- the social medium/network from the copyfile
#	host_rule	- the host's verdict from the copyfile: strict, soft404 or unprobed.
#			  decides whether a bare 200 is a verdict - rules H1, H2, H3
# last line written out by curl has the format:
#	curl_rc %{exitcode} %{errormsg}\n
#-----------------------------------------------------------------------------------------------------
# use exit only if you know that there is no curl error (the last line contains curl rc and error msg).
#-----------------------------------------------------------------------------------------------------
# redirects:
# a chain that starts permanent (301/308): the result is the last permanent location
# e.g. 301 - 301 - 308 - 302 - 200 -> the location of the 308
# a chain that starts temporary (3XX but not 301/308): the result is where curl ends up
# e.g. 302 - 301 - 200 -> the 200
#-----------------------------------------------------------------------------------------------------

# H20-H26: the website answers, but nothing it says separates a page that exists from one
# that does not. beatport, discogs and residentadvisor refuse every request shape;
# currents.fm and last.fm answer 200 for an invented path; bsky.app answers 404 for every
# profile; a youtube watch page answers 200 for a video that is gone. all measured - see
# the rules catalogue
function concludes_nothing() {
	if (link_sm ~ /^(beatport|discogs|residentadvisor|currents\.fm|last\.fm|bluesky)$/) return 1
	if (link ~ /youtube\.com\/watch\?v=/) return 1
	return 0
}

# H7, H13, H15-H19: media probed with an invented twin, where a 200 is a verdict on its own
function medium_decides_on_200() {
	return (link_sm ~ /^(wordpress|soundcloud|youtube|vimeo|flickr|x|linkedin)$/)
}

# H4, H9, H11, H12, H14: a 200 is not enough, the rule needs a later header or the content
function needs_more_than_status() {
	if (link_sm ~ /^(bandcamp|facebook|instagram|linktree|mixcloud)$/) return 1
	# soundcloud track links (https://soundcloud.com/profile/track) need a content-length;
	# a soundcloud profile link is decided by its 200 - H12 against H13
	if (link ~ /^https?:\/\/([^\/\.]+\.)*soundcloud\.com(\/[^\/]+){2,}/) return 1
	return 0
}

BEGIN {
	headers = 0			# needed to check end of header blocks and start of content
	redir = "\\N"		# db field with the sequence of redirection codes, delimited with blanks
	perm_start = 0		# switch to tell if the redirection(s) started with a permanent redir.
						# -> if true (1) then the result values are stored in the array perm_result
	status = "\\N"; proto = "\\N"; msg = "\\N"; location = "\\N"; ok_h = "\\N"; ok = "\\N"
	# init the facebook switches - see the location rule, the block reset and the END block
	fb_login = 0; fb_r = 0; fb_ok = 0
	# an unknown host cannot certify anything - H3
	if (host_rule == "") host_rule = "unprobed"
}
# action for all lines
{sub(/\r$/,"")}		# get rid of the trailing \r for all lines
# first line
(NR == 1) {
	# must be a HTTP header or a curl rc with error message
	if ($1 == "curl_rc") exit 	# printing is handled in END block. for curl_rc see curl call in brokenlink.sh
	if ($1 ~ /HTTP/) {
		headers = 1
	} else {
		msg = "header error from awk - header 1 neither curl_rc nor matches HTTP: " $0 ", link: " link
		status = 800
		exit 1		# skip all further headers, print result in END block, exit with error		
	}
}
# empty line after headers-block
headers && /^$/ {
	# a headers set ends with an empty line 
	# the next line can be the start of a redirection header set or start of content (for mixcloud)
	getline
	sub(/\r$/,"")		# get rid of the trailing \r
	# facebook: the header that separates an existing page from a missing one sits on
	# the 302 to /login/, not on the final 200, so remember it before the reset below
	if (link_sm == "facebook" && fb_login && fb_r) fb_ok = 1
	fb_login = 0; fb_r = 0
	if ($0 ~ /^HTTP/) {
		# a new header block (redirection) -> init db variables except location (remember location of last redir)
		status = "\\N"
		proto = "\\N"
		msg = "\\N"
		# location = "\\N";
		ok_h = "\\N"
		ok = "\\N"
	} else {
		# content follows
		headers = 0
	}
}
# http header, first line of a header-block
headers && /^HTTP/  {
	proto = $1
	status = $2
	if ($3 != "") msg = substr($0, match($0, $3))		# rest of the line, including $3
	# check status error
	if (status !~ /^[[:digit:]]{3}$/) {
		msg = "header error from awk: no status found in header /HTTP/: " $0 ", link: " link
		status = 800
		exit 1		# skip all further headers, print result in END block, exit with error
	}
	# check permanent redirection:
	# exit if no permanent redirection follows (and print perm_result in END block)
	if (status != 301 && status != 308 && "status" in perm_result) exit
	# check status
	if (status == 200) {
		if (needs_more_than_status()) {
			next	# get the next header line
		} else if (concludes_nothing()) {
			exit	# skip all further headers and print result in the END block
		} else if (medium_decides_on_200()) {
			ok = "t"
			exit
		} else {
			# no rule of its own: only a host that answers 404 for a page which was never
			# there may certify - H1. H2 and H3 leave ok unset
			if (host_rule == "strict") ok = "t"
			exit
		}
	} else if (status != 103 && (status < 300 || status > 399)) {
		# no 103 pre-info and no redirection, i.e. almost ok or client- or server error
		exit	# no more headers needed, print result in END block
	} else if (status ~ /301|308/) {
		# permanent redirection
		if (NR == 1) perm_start = 1
		redir = (redir == "\\N") ? status : redir " " status
		next 
	} else {
		# temporary redirection or 103 pre-info
		redir = (redir == "\\N") ? status : redir " " status
		next 
	}
}
# location header
(headers && tolower($1) == "location:") {   # some few smarties send Location
	if ($2 ~ /https?:\/\//) {
		location = $2
	} else {
		sub(/^\//,"",$2)						# strip the leading / if exists
		match(link, /^https?:\/\/[^\/]+/)		# regex for link ending with domain -> RLENGTH is set
		location = substr(link, 1, RLENGTH) "/" $2
	}
	# facebook: mark the block that bounces a logged out request to the login page
	if (link_sm == "facebook" && location ~ /^https:\/\/www\.facebook\.com\/login\//) fb_login = 1
	# H5: bandcamp sends a non existent subdomain to its signup page
	if (status == 303 && link_sm == "bandcamp") {
		split(link, a, /\/|\./)	# separator is / or . -> subdomain is the 3rd element
		if (location == "https://bandcamp.com/signup?new_domain=" a[3]) {
			status = 404
			exit
		} 
	}
	# H6: wordpress sends a non existent subdomain to its typo page
	if (status == 302 && link_sm == "wordpress") {
		split(link, a, /\/|\./)	# separator is / or . -> subdomain is the 3rd element
		if (location == "https://wordpress.com/typo/?subdomain=" a[3]) {
			status = 404
			exit
		} 
	}
	# preserve the result of a chain of permanent redirections to be printed if chain ends
	# -> perm_result is updated with each next permanent redirection
	# -> if any non-permanent status code follows, perm_result is printed instead
	if (perm_start && status ~ /301|308/) {
		perm_result["status"] = status
		perm_result["proto"] = proto
		perm_result["msg"] = msg
		perm_result["location"] = location
		perm_result["ok_h"] = ok_h
		perm_result["redir"] = redir
		perm_result["ok"] = ok
	}
	# further redirections might follow, so get next line (don't test this line with further rules)
	next
}
# link header -> H4, bandcamp only
(headers && tolower($1) == "link:") && (link_sm == "bandcamp") {
	# e.g. link: <https://ombrainternational.bandcamp.com/track/lemon-cake>;   rel="canonical"
	if ($2 ~ link) ok_h = (ok_h == "\\N") ? "l" : ok_h "l"
	next
}
# content-length header -> H11, H12
(headers && tolower($1) == "content-length:") && (link_sm ~ /linktree|soundcloud/) {
	# linktr.ee and soundcloud track links always answer 200, so the length decides
	ok_h = $2
	if (ok_h >= 5000 && link_sm == "linktree") ok = "t"
	if (ok_h >= 21000 && link_sm == "soundcloud") ok = "t"
	next
}
# content-security-policy-report-only header -> H8
(headers && link_sm == "facebook") && /^content-security-policy-report-only:/ {
	fb_r = 1
	next
}
# document|permissions|cross-origin-resource)-policy header -> H9, H10
(headers && link_sm == "instagram") && /^(document|permissions|cross-origin-resource)-policy:/ {
	ok_h = (ok_h == "\\N") ? substr($1, 1, 1) : ok_h substr($1, 1, 1)
	next
}
# content lookup -> H14, the only rule left that reads the body
(headers == 0 && link_sm == "mixcloud") && /<title>Page Not Found \| Mixcloud<\/title>/ {
	ok_h = "not found"
	status = 404
}
END {
	OFS = "\t"
	# curl_rc is always the last output line from curl -> see call in brokenlinks.sh
	if ($1 == "curl_rc") {
		if ($2 > 0) {
			# C8: set status to 800 + curl rc, msg to the error message and print
			status = 800 + $2
			msg = substr($0, match($0, $3))
			# in case of a chain of permanent redirects set status and msg instead of the stored values
			if ("status" in perm_result) {
				perm_result["status"] = status
				perm_result["msg"] = msg
			}
		}
	}
	# if there was a chain of permanent redirects set results to the stored results
	# else
	# set ok for the rules which needed additional headers or content to decide upon ok
	# except those where content length decides, they are already set
	if ("status" in perm_result) {
		status = perm_result["status"]
		proto = perm_result["proto"]
		msg = perm_result["msg"]
		location = perm_result["location"]
		ok_h = perm_result["ok_h"]
		redir = perm_result["redir"]
		ok = perm_result["ok"]
	} else if (status == 200) {
		# H4: bandcamp only if the canonical link header matched
		if (ok_h ~ /l/ && link_sm == "bandcamp") ok = "t"
		# H8: facebook redirects logged out requests to /login/, so the link header with the
		# canonical url is gone and the final 200 is the login page for existing and
		# missing pages alike. what still differs is the 302: for an existing page it
		# carries content-security-policy-report-only, for a missing one it does not.
		# positive-only - no header means undecided, never broken.
		# checked 2026-09-12 over all 564 facebook links: 500 with, 40 without, 24 with
		# no /login/ hop at all (mostly /people/<name>/<id>/), left undecided.
		if (fb_ok && link_sm == "facebook") {
			ok_h = (ok_h == "\\N") ? "r" : ok_h "r"
			ok = "t"
		}
		# H9: instagram only if ok-headers d, c and p are present, and only if the
		# request was not redirected to the login page: from a datacenter ip
		# instagram answers every profile with that page, whose headers carry
		# d, c and p whether the profile exists or not - X5, checked 2026-09-24
		# from the server, where 6 of 6 invented usernames came back ok
		if (ok_h ~ /d/ && ok_h ~ /c/ && ok_h ~ /p/ && link_sm == "instagram" &&
			location !~ /instagram\.com\/accounts\/login\//) ok = "t"
		# H10: only the document-policy header and nothing else is what a handle that does
		# not exist answers: 6 invented ones 2026-09-24, 8 real dead ones 2026-10-07,
		# no counterexample against 614 live ones with all four. the only rule that calls
		# a link dead from a header signature. it cannot happen from a datacenter ip,
		# where every request is redirected to the login page and carries all four
		if (ok_h == "d" && link_sm == "instagram") ok = "f"
		# H14: mixcloud carries the content in the same request, so ok only if the
		# "not found" marker was absent, i.e. ok_h was never set to "not found"
		if (link_sm == "mixcloud" && ok_h == "\\N") ok = "t"
	}
	# print fields to outfile in the sequence of the temp table fields (for update of brokenlinks)
	print link, status, proto, msg, location, ok_h, redir, ok 
}
