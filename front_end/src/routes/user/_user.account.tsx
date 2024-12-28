import { Section } from '@/components/Section'
import { updateUser } from '@/lib/user'
import { createFileRoute, useRouteContext } from '@tanstack/react-router'
import { MdAccountCircle } from 'react-icons/md'

export const Route = createFileRoute('/user/_user/account')({
  component: C,
})


function C() {
  const [user, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })

  return (
    <Section title={"user account"} icon={
      <MdAccountCircle />
    }>
      <div className="">
        <button onClick={() => {
          dispatch!(old => updateUser(old).logout())
        }} >
          log out
        </button>
      </div>
    </Section>
  )

}