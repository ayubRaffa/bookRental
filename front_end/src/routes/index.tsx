import { createFileRoute } from '@tanstack/react-router'
import axios from 'axios'
// import { useQuery } from '@tanstack/react-query'
// import { useEffect } from 'preact/hooks'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {


  /*   const data = useQuery({
      queryKey: ["kdj"],
      queryFn: () => axios.get("/api/books")
    })
    console.log("🚀 ~ Home ~ data:", data) */

  return (
    <div className="p-2">
      <h3>Welcome Home!</h3>
    </div>
  )
}
