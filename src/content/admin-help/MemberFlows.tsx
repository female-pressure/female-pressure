import type { ReactNode } from "react"
import classnames from "classnames"
import Validity from "./Validity"
import styles from "./Flow.module.scss"

const H = 130

// a white box is a mail
const Box = ({
  x,
  y,
  w,
  title,
  lines,
  mail = false,
  h = H,
}: {
  x: number
  y: number
  w: number
  title: string
  lines: ReactNode[]
  mail?: boolean
  h?: number
}) => (
  <g className={mail ? styles.db : undefined}>
    <rect x={x} y={y} width={w} height={h} />
    <text x={x + 16} y={y + 34}>
      {title}
    </text>
    {lines.map((line, i) => (
      <text key={i} className={styles.small} x={x + 16} y={y + 62 + 22 * i}>
        {line}
      </text>
    ))}
  </g>
)

const Marker = ({ id }: { id: string }) => (
  <defs>
    <marker
      id={id}
      viewBox="0 0 10 10"
      refX="9"
      refY="5"
      markerWidth="7"
      markerHeight="7"
      orient="auto"
    >
      <path className={styles.arrowHead} d="M0,0 L10,5 L0,10 z" />
    </marker>
  </defs>
)

const Arrow = ({
  id,
  d,
  dashed = false,
}: {
  id: string
  d: string
  dashed?: boolean
}) => (
  <path
    className={classnames(styles.line, dashed && styles.dashed)}
    d={d}
    markerEnd={`url(#${id})`}
  />
)

const Label = ({
  x,
  y,
  children,
}: {
  x: number
  y: number
  children: string
}) => (
  <text className={styles.small} x={x} y={y}>
    {children}
  </text>
)

export function JoinFlow() {
  const id = "joinFlowArrow"
  const w = 180
  const col = (n: number) => n * 215
  return (
    <svg
      className={styles.flow}
      viewBox="-2 -2 1044 386"
      role="img"
      aria-label="join form, verification mail, join request approved or declined, approval mail, create account"
    >
      <Marker id={id} />
      <Box
        x={col(0)}
        y={20}
        w={w}
        title="join form"
        lines={["faq, code of conduct,", "the application"]}
      />
      <Box
        x={col(1)}
        y={20}
        w={w}
        mail
        title="verification mail"
        lines={[
          "they click the link,",
          <>
            valid for <Validity table="members" type="email_verify" />
          </>,
        ]}
      />
      <Box
        x={col(2)}
        y={20}
        w={w}
        title="join request"
        lines={["an admin approves", "or declines"]}
      />
      <Box
        x={col(3)}
        y={20}
        w={w}
        mail
        title="approval mail"
        lines={[
          "link to create",
          "the account, valid",
          <>
            for <Validity table="members" type="create_account" />
          </>,
        ]}
      />
      <Box
        x={col(4)}
        y={20}
        w={w}
        title="create account"
        lines={["password and profile:", "now a member"]}
      />
      <Box
        x={col(1)}
        y={230}
        w={w}
        title="not verified"
        lines={["incomplete", "applications; deleted", "when expired"]}
      />
      <Box
        x={col(2)}
        y={230}
        w={w}
        mail
        title="declined"
        lines={["application deleted,", "mail sent"]}
      />
      <Box
        x={col(3)}
        y={230}
        w={w}
        h={H + 22}
        title="not created"
        lines={[
          "pending accounts:",
          "resend or revoke;",
          "one reminder;",
          "deleted when expired",
        ]}
      />
      {[0, 1, 2, 3].map((n) => (
        <Arrow key={n} id={id} d={`M${col(n) + w},85 L${col(n + 1) - 2},85`} />
      ))}
      {[1, 2, 3].map((n) => (
        <Arrow
          key={n}
          id={id}
          dashed
          d={`M${col(n) + w / 2},150 L${col(n) + w / 2},228`}
        />
      ))}
    </svg>
  )
}

export function ResetFlow() {
  const id = "resetFlowArrow"
  const w = 230
  const col = (n: number) => n * 270
  return (
    <svg
      className={styles.flow}
      viewBox="-2 -2 1044 364"
      role="img"
      aria-label="forgot password, reset mail, new password, log in; other accounts get a different mail"
    >
      <Marker id={id} />
      <Box
        x={col(0)}
        y={20}
        w={w}
        title="forgot password"
        lines={["they enter their", "email address"]}
      />
      <Box
        x={col(1)}
        y={20}
        w={w}
        mail
        title="reset mail"
        lines={[
          "link to a new password,",
          <>
            valid for <Validity table="members" type="pw_reset" />
          </>,
        ]}
      />
      <Box
        x={col(2)}
        y={20}
        w={w}
        title="new password"
        lines={["at least 8 characters;", "all their sessions end"]}
      />
      <Box
        x={col(3)}
        y={20}
        w={w}
        title="log in"
        lines={["with the new password"]}
      />
      <Box
        x={col(1)}
        y={230}
        w={w}
        mail
        title="a different mail"
        lines={[
          "for applicants, approved",
          "and legacy members,",
          "expired links and more",
        ]}
      />
      {[0, 1, 2].map((n) => (
        <Arrow key={n} id={id} d={`M${col(n) + w},85 L${col(n + 1) - 2},85`} />
      ))}
      <Arrow
        id={id}
        dashed
        d={`M${w / 2},150 L${w / 2},295 L${col(1) - 2},295`}
      />
    </svg>
  )
}

export function LegacyFlow() {
  const id = "legacyFlowArrow"
  const w = 230
  const col = (n: number) => n * 270
  const row = (n: number) => 50 + n * 170
  const mid = (n: number) => row(n) + H / 2
  const center = (n: number) => col(n) + w / 2
  return (
    <svg
      className={styles.flow}
      viewBox="-2 -2 1044 714"
      role="img"
      aria-label="a legacy member logs in with old username and password, or uses forgot password, the legacy reset mail and the old username check; both lead to verify email and the verification mail. a superadmin tells a member who forgot the old username, and replaces the stored address for a member without access to it"
    >
      <Marker id={id} />
      <Box
        x={col(0)}
        y={row(0)}
        w={w}
        title="log in"
        lines={["with old username", "and password"]}
      />
      <Box
        x={col(2)}
        y={row(0)}
        w={w}
        title="forgot old username"
        lines={[
          "they mail female:pressure;",
          "a superadmin checks their",
          "identity and tells them",
        ]}
      />
      <Box
        x={col(0)}
        y={row(1)}
        w={w}
        title="forgot password"
        lines={["with the address", "stored for them"]}
      />
      <Box
        x={col(1)}
        y={row(1)}
        w={w}
        mail
        title="legacy reset mail"
        lines={[
          "link to the old",
          "username check, valid",
          <>
            for <Validity table="members" type="old_login_reset_password" />
          </>,
        ]}
      />
      <Box
        x={col(2)}
        y={row(1)}
        w={w}
        title="old username check"
        lines={["they enter their", "old username"]}
      />
      <Box
        x={col(3)}
        y={row(1)}
        w={w}
        title="verify email"
        lines={["an address of their", "choice and the", "privacy consent"]}
      />
      <Box
        x={col(3)}
        y={row(2)}
        w={w}
        mail
        title="verification mail"
        lines={[
          "they click the link,",
          <>
            valid for <Validity table="members" type="email_verify" />
          </>,
        ]}
      />
      <Box
        x={col(2)}
        y={row(2)}
        w={w}
        title="address verified"
        lines={["old username gone;", "they log in with", "the address"]}
      />
      <Box
        x={col(1)}
        y={row(2)}
        w={w}
        title="forgot password"
        lines={["if they do not know", "the password:", "a regular reset"]}
      />
      <Box
        x={col(0)}
        y={row(2)}
        w={w}
        title="superadmin"
        lines={["checks their identity", "and replaces the", "stored address"]}
      />
      <Box
        x={col(0)}
        y={row(3)}
        w={w}
        title="no access"
        lines={["to the stored address:", "they mail", "female:pressure"]}
      />
      <Arrow
        id={id}
        d={`M${center(0)},${row(0)} L${center(0)},22 L${col(3) + w - 30},22 L${col(3) + w - 30},${row(1) - 2}`}
      />
      <Label x={col(1)} y={14}>
        knows their credentials
      </Label>
      <Arrow
        id={id}
        dashed
        d={`M${center(2)},${row(0) + H} L${center(2)},${row(1) - 2}`}
      />
      {[0, 1, 2].map((n) => (
        <Arrow
          key={n}
          id={id}
          d={`M${col(n) + w},${mid(1)} L${col(n + 1) - 2},${mid(1)}`}
        />
      ))}
      <Arrow
        id={id}
        d={`M${center(3)},${row(1) + H} L${center(3)},${row(2) - 2}`}
      />
      <Arrow id={id} d={`M${col(3)},${mid(2)} L${col(2) + w + 2},${mid(2)}`} />
      <Arrow
        id={id}
        dashed
        d={`M${col(2)},${mid(2)} L${col(1) + w + 2},${mid(2)}`}
      />
      <Arrow
        id={id}
        d={`M${center(0)},${row(3)} L${center(0)},${row(2) + H + 2}`}
      />
      <Arrow
        id={id}
        d={`M${center(0)},${row(2)} L${center(0)},${row(1) + H + 2}`}
      />
      <Label x={center(0) + 12} y={row(2) - 14}>
        the new address
      </Label>
    </svg>
  )
}
