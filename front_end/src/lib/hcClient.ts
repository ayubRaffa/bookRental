import { ClientResponse, hc } from "hono/client";
import { type ApiRoutes } from '../../../server/app'


export const client = hc<ApiRoutes>("/")


export async function fetch<T>(clientResponse: () => Promise<ClientResponse<T, number, "json">>) {

  const res = await clientResponse()
  if (!res.ok) {
    const error = await res.text()
    const [message, cause] = error.split("::")

    throw {
      message: message || res.statusText || "server_error",
      status: res.status || 500,
      cause
    }
  }
  const data = await res.json();
  return data
}