// import { ContributorDetailsOptions } from '@/lib/queriesOptions'
// import { baseUrls } from '@/utils/variables'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { ContributorDetailsOptions } from '../../lib/queriesOptions'
import { baseUrls } from '../../utils/variables'

export const Route = createFileRoute('/Contributor/_Cont/$Cont_id')({
  component: Component,
  loader({ params, context: { queryClient } }) {
    return queryClient.ensureQueryData(ContributorDetailsOptions(params.Cont_id))
  },
  onError(err) {
    console.log('🚀 ~ onError ~ err:', err)
  },
  pendingComponent: () => {
    return <div>loading</div>
  },
})


function Component() {
  const Cont_id = Route.useParams().Cont_id
  const { data } = useSuspenseQuery(ContributorDetailsOptions(Cont_id))
  return (
    <div>
      {data.profileImageUrl &&
        <img src={baseUrls.profileImageUrl + data.profileImageUrl} alt="" />
      }
    </div>
  )
}