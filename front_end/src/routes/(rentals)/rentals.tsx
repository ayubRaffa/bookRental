import { Section } from "@/components/Section";
import { createFileRoute } from "@tanstack/react-router";
import { PiHandshake } from "react-icons/pi";
export const Route = createFileRoute('/(rentals)/rentals')({
  component: C,
})


function C() {
  <Section title={"rentals"} icon={
    <PiHandshake />
  }>
    <div>
      (rentals)/rentals
    </div>
  </Section>
}