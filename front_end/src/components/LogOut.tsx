import { useRouteContext } from "@tanstack/react-router"
import Dialog from "./dialogs/Dialog"
import { newUserData } from "@/lib/user"

export function LogOut({ signOutConfirm, setSignOutConfirm }: { signOutConfirm: boolean, setSignOutConfirm: React.Dispatch<React.SetStateAction<boolean>> }) {
  const dispatch = useRouteContext({
    from: '__root__', select(search) {
      return search.userState[1]!
    },
  })

  return (
    <Dialog show={signOutConfirm} setShow={setSignOutConfirm}>

      <div className={" flex flex-col gap-3 "}>
        <p>
          are you sure you wanna sign out ?
        </p>
        <div className="flex justify-center gap-6">
          <button
            className="hover:bg-slate-500 border rounded-lg border-black px-6 py-1"
            onClick={() => {
              dispatch(old => newUserData(old).logout())

            }}
          >
            <p>yes</p>
          </button>

          <button
            className="hover:bg-slate-500 border rounded-lg border-black px-6 py-1"
            onClick={() => { setSignOutConfirm(false) }}
          >
            <p>no</p>
          </button>
        </div>
      </div>
    </Dialog>

  )
}