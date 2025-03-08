import { newUserData } from "@/lib/user"
import { GoogleSignUpMutationFn } from "@/lib/userQueries/userMutateOptions"
import { useMutation } from "@tanstack/react-query"
import { useRouteContext } from "@tanstack/react-router"
import { FcGoogle } from "react-icons/fc"

export function SigningWithGoogle({ title }: { title?: string }) {

  const [, dispatch] = useRouteContext({
    from: '__root__',
    select(search) {
      return search.userState
    },
  })


  const mutation = useMutation({
    mutationFn: GoogleSignUpMutationFn,
    onSuccess(data) {
      dispatch!(old => newUserData(old).login(data, false))
    },
    onSettled(data, error, variables, context) {
      console.log("🚀 ~ onSettled ~ data, error, variables, context:", data, error, variables, context)
    },

  })


  return (
    <div className={"flex justify-center mb-4"} >
      <button className={"px-2 py-1 rounded-lg flex items-center gap-2 border shadow bg-secondary text-background"} onClick={() => {
        mutation.mutate()
      }
      }>
        <FcGoogle className={"size-6"} />
        <span>
          {title || <>signing with Google</>}
        </span>
      </button>
    </div>
  )
}