import { Section } from "@/components/Section";
import { createFileRoute, Outlet, useRouteContext } from "@tanstack/react-router";
import { PiHandshake } from "react-icons/pi";
export const Route = createFileRoute('/(rentals)/rentals')({
  component: C,
})


function C() {
  return <Section title={"rentals"} icon={
    <PiHandshake />
  }>
    <Outlet />
  </Section>
}