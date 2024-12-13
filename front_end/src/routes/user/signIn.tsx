import SignIn from '@/ui/user/SignIn'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/user/signIn')({
  component: C,
})


function C() {
  return <SignIn />
}