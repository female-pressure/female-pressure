# drops the COMMENT ON entries from a pg_dump file: comparisons ignore comments
/^-- Name: / { skip = ($0 ~ /; Type: COMMENT; /) }
!skip
