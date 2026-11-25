import styles from "./Flow.module.scss"

export default function LinkCheckFlow() {
  return (
    <svg
      className={styles.flow}
      viewBox="-2 -2 1044 382"
      role="img"
      aria-label="the sources feed the run, the run writes the results, the admin pages show them, and admins give a verdict, fix links or write a new link into the sources"
    >
      <defs>
        <marker
          id="linkCheckFlowArrow"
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
      <g className={styles.db}>
        <rect x="0" y="20" width="230" height="150" />
        <text x="16" y="54">
          sources
        </text>
        <text className={styles.small} x="16" y="82">
          member profiles, press,
        </text>
        <text className={styles.small} x="16" y="104">
          links, podcasts, events,
        </text>
        <text className={styles.small} x="16" y="126">
          projects, the app’s code
        </text>
      </g>
      <g>
        <rect x="270" y="20" width="230" height="150" />
        <text x="286" y="54">
          run
        </text>
        <text className={styles.small} x="286" y="82">
          nightly from the server,
        </text>
        <text className={styles.small} x="286" y="104">
          now and then locally;
        </text>
        <text className={styles.small} x="286" y="126">
          every link through its rules
        </text>
      </g>
      <g className={styles.db}>
        <rect x="540" y="20" width="230" height="150" />
        <text x="556" y="54">
          results
        </text>
        <text className={styles.small} x="556" y="82">
          ok, broken or undecided,
        </text>
        <text className={styles.small} x="556" y="104">
          with the status code and
        </text>
        <text className={styles.small} x="556" y="126">
          what the rules found
        </text>
      </g>
      <g>
        <rect x="810" y="20" width="230" height="150" />
        <text x="826" y="54">
          admin pages
        </text>
        <text className={styles.small} x="826" y="82">
          link check,
        </text>
        <text className={styles.small} x="826" y="104">
          member link check,
        </text>
        <text className={styles.small} x="826" y="126">
          member link repair,
        </text>
        <text className={styles.small} x="826" y="148">
          static links
        </text>
      </g>
      <g>
        <rect x="540" y="240" width="500" height="134" />
        <text x="556" y="274">
          admins
        </text>
        <text className={styles.small} x="556" y="302">
          give a verdict [ok or broken], use the new link
        </text>
        <text className={styles.small} x="556" y="324">
          of a permanent redirect, replace a link or suggest
        </text>
        <text className={styles.small} x="556" y="346">
          a new one, fix it where it is used
        </text>
      </g>
      <path
        className={styles.line}
        markerEnd="url(#linkCheckFlowArrow)"
        d="M230,95 L268,95"
      />
      <path
        className={styles.line}
        markerEnd="url(#linkCheckFlowArrow)"
        d="M500,95 L538,95"
      />
      <path
        className={styles.line}
        markerEnd="url(#linkCheckFlowArrow)"
        d="M770,95 L808,95"
      />
      <path
        className={styles.line}
        markerEnd="url(#linkCheckFlowArrow)"
        d="M925,170 L925,238"
      />
      <path
        className={styles.line}
        markerEnd="url(#linkCheckFlowArrow)"
        d="M600,240 L600,172"
      />
      <text className={styles.small} x="612" y="212">
        a verdict
      </text>
      <path
        className={styles.line}
        markerEnd="url(#linkCheckFlowArrow)"
        d="M540,296 L115,296 L115,172"
      />
      <text className={styles.small} x="160" y="286">
        the new link is written where the old one is used
      </text>
    </svg>
  )
}
