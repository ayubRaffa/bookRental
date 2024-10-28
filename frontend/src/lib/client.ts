
import { hc } from "hono/client"
import { type ApiRoutes } from "../../../server/app"

const client = hc<ApiRoutes>("/")

const b = client.api.books.$get()