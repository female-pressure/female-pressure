import type { ReactNode } from "react"
import Link from "next/link"

import type { LinkState } from "@/db/models/authModel"
import FlowNode from "./FlowNode"

type LinkKind = "verify" | "account" | "invite" | "reset"

// only on the neutral "account created" page
const logIn = (
  <Link href="/member/login" className="clickLink">
    log in
  </Link>
)
const applyAgain = (
  <Link href="/join" className="errorLink">
    apply again
  </Link>
)
const memberLinks = (
  <>
    please{" "}
    <Link href="/member/login" className="errorLink">
      log in
    </Link>
    ,{" "}
    <Link href="/member/forgot-password" className="errorLink">
      reset your password
    </Link>
    , or{" "}
    <Link href="/search" className="errorLink">
      search for your profile
    </Link>
    .
  </>
)

function message(
  state: LinkState,
  kind: LinkKind
): { title: string; text: ReactNode | ReactNode[]; error?: true } | null {
  if (state.found === "member") {
    if (state.link === "replaced") {
      const purpose = {
        verify: "verify your email address",
        account: "create your account",
        invite: "create your account",
        reset: "reset your password",
      }[kind]
      return {
        title: "link replaced",
        error: true,
        text: `this link has been replaced by a newer one. please use the link in the most recent email to ${purpose}.`,
      }
    }
    // a member's verify link or a reset link: used and expired look the same,
    // so the page keeps its "invalid" text. an admin_only's verify link is
    // most likely her invitation (the trigger clears its hash on account
    // creation)
    if (
      state.accountCreated &&
      (kind === "account" ||
        kind === "invite" ||
        (kind === "verify" && state.memberStatus === "admin_only"))
    ) {
      return {
        title: "account created",
        text: <>your account has already been created. please {logIn}.</>,
      }
    }
    if (kind === "verify" && state.link === "used") {
      if (state.memberStatus === "applicant") {
        return {
          title: "email verified",
          text: "your email address has already been verified. your application is being reviewed; we'll contact you by email.",
        }
      }
      if (state.memberStatus === "approved" && !state.invited) {
        return {
          title: "email verified",
          text: "your email address has already been verified and your application approved. please use the create account link we emailed you.",
        }
      }
    }
    return null
  }

  if (state.invited) {
    return state.byAdmin
      ? {
          title: "invitation withdrawn",
          error: true,
          text: "sorry, this invitation was withdrawn. we've sent you an email explaining why.",
        }
      : {
          title: "invitation expired",
          error: true,
          text: "sorry, this invitation has expired. please ask the admin who invited you for a new one.",
        }
  }
  if (state.memberStatus === "applicant") {
    if (
      state.declineType === "duplicate" ||
      state.declineType === "possible_duplicate"
    ) {
      return {
        title: "link invalid",
        error: true,
        text: (
          <>
            sorry, this link is no longer valid: you seem to be a member
            already. {memberLinks}
          </>
        ),
      }
    }
    return state.byAdmin
      ? {
          title: "link invalid",
          error: true,
          // a standard decline sends a mail; a delete without a type doesn't
          text:
            state.declineType === "standard"
              ? "sorry, this link is no longer valid: your application was not accepted. we've sent you an email explaining why."
              : "sorry, this link is no longer valid: your application was not accepted.",
        }
      : {
          title: "link expired",
          error: true,
          text: (
            <>
              sorry, this link has expired and your application was removed.
              you're welcome to {applyAgain}.
            </>
          ),
        }
  }
  if (state.memberStatus === "approved") {
    return state.byAdmin
      ? {
          title: "approval withdrawn",
          error: true,
          text: "sorry, this link is no longer valid: your approval was withdrawn. we've sent you an email explaining why.",
        }
      : {
          title: "link expired",
          error: true,
          text: (
            <>
              sorry, this link has expired and your account was not created.
              we've sent you an email with a link to {applyAgain}.
            </>
          ),
        }
  }
  // the account existed: only a self-delete clears admin_id
  if (!state.byAdmin && state.memberStatus !== "deceased_member") {
    return {
      title: "account deleted",
      error: true,
      text:
        state.memberStatus === "member" ? (
          <>
            sorry, this link is no longer valid: you deleted your account.
            we&apos;d love to welcome you back, so feel free to {applyAgain}.
          </>
        ) : (
          "sorry, this link is no longer valid: you deleted your account."
        ),
    }
  }
  return {
    title: "account deleted",
    error: true,
    text: (
      <>
        sorry, this link is no longer valid: your account has been deleted. if
        you&apos;d like to know more, please write to{" "}
        <a href="mailto:info@femalepressure.net" className="errorLink">
          info@femalepressure.net
        </a>
        .
      </>
    ),
  }
}

// what happened to a link that no longer matches; null when nothing specific
// can be said, so the page keeps its own "invalid" text
function linkStateResult(state: LinkState | null, kind: LinkKind) {
  const result = state && message(state, kind)
  if (!result) {
    return null
  }
  const paragraphs = Array.isArray(result.text) ? result.text : [result.text]
  return (
    <FlowNode title={result.title} status={result.error ? "error" : undefined}>
      {paragraphs.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
    </FlowNode>
  )
}

export { linkStateResult }
