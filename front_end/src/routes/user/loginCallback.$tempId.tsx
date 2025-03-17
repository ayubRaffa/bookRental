import Pending from '@/components/pending'
import { newUserData } from '@/lib/user'
import { callbackSigningMutationFn } from '@/lib/userQueries/userMutateOptions'
import { useMutation } from '@tanstack/react-query'
import {
  createFileRoute,
  Link,
  Navigate,
  useRouteContext,
} from '@tanstack/react-router'
import { useEffect } from 'react'
import { GiBookmark, GiBookshelf } from 'react-icons/gi'
import { PiSealCheck } from 'react-icons/pi'
import { APP_INFO } from '../../../../utils/constants'

export const Route = createFileRoute('/user/loginCallback/$tempId')({
  component: C,
})

function C() {
  const tempId = Route.useParams().tempId
  const [user, dispatch] = useRouteContext({
    from: '__root__',
    select(search) {
      return search.userState
    },
  })

  const callbackSignInMutation = useMutation({
    mutationFn: callbackSigningMutationFn,
    onSettled(data, error, variables, context) {
      console.log(
        '🚀 ~ onSettled ~ data, error, variables, context:',
        data,
        error,
        variables,
        context,
      )
    },
    onSuccess(data, variables, context) {
      dispatch!((old) => newUserData(old).login(data, true))
    },
  })

  useEffect(() => {
    callbackSignInMutation.mutate(tempId)
  }, [user, tempId])

  if (callbackSignInMutation.isError) return (
    <Navigate to={"/user/account"} replace />
  )

  if (user.status === 'loggedIn')
    return (
      <div className={'flex flex-col gap-6 items-center'}>
        <div className={'flex gap-2'}>
          <PiSealCheck className={'text-green-700 size-10'} />
          <h3>Sign-Up Successful!</h3>
        </div>
        <h4 className={'py-2'}>
          welcome to <em>{APP_INFO.name}</em> ! your account has been created
          successfully. you can now choose a plan and start renting books
          immediately.
        </h4>
        <div className={"self-start flex gap-3 items-center "}>
          <Link
            className={'underline underline-offset-2 flex gap-2 items-center'}
            to={'/books/filter'}
            replace
            search={{ sortBy: 'recently added' }}
            state={{ __tempKey: location.pathname }}
          >
            <GiBookshelf className="text-accent" />
            <em>discover latest additions</em>
          </Link>
          <Link
            to={'/user/plans'}
            replace
            className={'underline underline-offset-2 flex gap-2 items-center'}
          >
            <GiBookmark className="text-accent" />
            <em>choose a plan</em>
          </Link>
        </div>
      </div>
    )

  return (
    <div>
      <Pending page label={'processing request! please wait'} />
    </div>
  )
}
