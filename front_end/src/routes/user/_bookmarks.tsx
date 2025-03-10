import { Section } from '@/components/Section'
import {
  createFileRoute,
  Link,
  Outlet,
  useRouteContext,
} from '@tanstack/react-router'
import { GiBookmarklet } from 'react-icons/gi'
import { IoIosUnlock } from 'react-icons/io'
import { LuBookMarked } from 'react-icons/lu'

export const Route = createFileRoute('/user/_bookmarks')({
  component: C,
})

function C() {
  const {
    userState: [user],
  } = useRouteContext({ from: '__root__' })
  if (user.status !== 'loggedIn')
    return (
      <div
        className={
          'flex flex-col gap-4 justify-center items-center mx-auto max-w-sm py-8'
        }
      >
        <GiBookmarklet className={'size-20  opacity-50'} />
        <p className={'text-center'}>
          sign up now, and save your books to your bookmarks and find them here
          anytime!
        </p>
        <Link
          to={'/user/account'}
          state={{ __tempKey: "loggedIn" + location.pathname }}
          className={'underline underline-offset-2 flex gap-2 items-center'}
        >
          <IoIosUnlock className="text-accent" />
          <em>
            <span>sign up now</span>
          </em>
        </Link>
      </div>
    )
  return (
    <Section noBorder noWrap title={'bookmarks'} icon={<LuBookMarked />}>
      <div className=" flex flex-col gap-6">
        <h1 className="self-center">saved collection</h1>
        <p className="text-center  self-center">
          Easily access and revisit your favorite books.
          <br />
          save books to your bookmarks and find them anytime!
        </p>

        <Outlet />
      </div>
    </Section>
  )
}
