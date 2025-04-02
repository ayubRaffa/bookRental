import { ErrorC } from '@/components/errs/ErrorC'
import { Section } from '@/components/Section'
import { createFileRoute, Outlet } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next';
import { FiFilter } from 'react-icons/fi'
import { SiMeilisearch } from "react-icons/si";
export const Route = createFileRoute('/books/_books')({
  component: Component,
})

function Component() {
  useTranslation(["books"])
  return (
    <Section noBorder noWrap title={"search & filter"}
      icon={
        <SiMeilisearch />
      }
    >
      <div className=" flex flex-col gap-6">
        <h1 className="self-center">filter & sort</h1>
        <p className="text-center  self-center">
          Welcome to your portal for discovering new worlds!
          <br />
          Use our book-Finder to filter by genre, author, series and more, and let
          us guide you to your next unforgettable read.
          <br />
          Whether you're after a thrilling adventure, heartfelt stories, or
          something entirely new, start your journey ere and find the stores that
          resonate with you
        </p>

        <Outlet />
      </div>
    </Section>
  )
}
