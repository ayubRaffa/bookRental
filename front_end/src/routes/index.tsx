import { Rang } from '@/ui/Ranger'
import { createFileRoute } from '@tanstack/react-router'
// import { BooksQueryOptions } from '../queries/options'
// import { useQuery } from '@tanstack/react-query'
// import { useQuery } from '@tanstack/react-query'
// import { useEffect } from 'preact/hooks'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {

  // const { data, error, isPending } = useQuery(BooksQueryOptions)
  // console.log("🚀 ~ Home ~ data:", data, "error", error)
  return (
    <div className="p-2">
      <h3>Welcome Home!</h3>
      {/* <Rang /> */}
    </div>
  )
}
