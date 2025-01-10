import { Section } from "@/components/Section";
import { bookRentFn } from "@/lib/userQueries/userMutateOptions";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Outlet, useRouteContext } from "@tanstack/react-router";
import { PiHandshake } from "react-icons/pi";
export const Route = createFileRoute('/(rentals)/rentals')({
  component: C,
})


function C() {

  const [user, dispach] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })



  return <Section title={"rentals"} icon={
    <PiHandshake />
  }>
    <Outlet />
  </Section>
}