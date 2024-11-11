import Image from "next/image"

import styles from "./homeBox.module.scss"

interface Props {
  title: string
  onRefresh: () => void
}

export default function HomeBoxHeader(props: Props) {
  return (
    <h3 className={styles.homeBoxHeader}>
      {props.title}
      <Image
        src={`/symbols/refresh-arrow.png`}
        alt={"refresh arrow"}
        width={16}
        height={15}
        style={{ margin: 0, float: "right", cursor: "pointer" }}
        onClick={props.onRefresh}
      />
    </h3>
  )
}
