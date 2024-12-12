import { customErr } from "@/lib/userMutateOptions"

const Err = ({ err }: { err: customErr }) => {
  return (
    <div className={"flex gap-2 items-stretch "}>
      <em className={"err"}>
        {err.status}
      </em>
      <div className="border-l bg-destructive"></div>
      <strong className={"err"}>
        {typeof err.message === "string" ? err.message : "an error occurred"}
      </strong>
    </div>
  )
}

export default Err