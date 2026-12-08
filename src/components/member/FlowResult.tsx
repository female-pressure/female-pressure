import FlowNode from "./FlowNode"

interface Props {
  title?: string
  children: React.ReactNode
  status?: "error"
}

const FlowResult = ({ title, children, status }: Props) => (
  <FlowNode title={title} status={status}>
    <p>{children}</p>
  </FlowNode>
)

export default FlowResult
