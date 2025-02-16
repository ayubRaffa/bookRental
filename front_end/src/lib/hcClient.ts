import { ClientResponse, hc } from "hono/client";
import { type ApiRoutes } from '../../../server/app'
import { SERVER_ERROR } from "../../../@types/types";
import { user } from "./user";
import i18next from "i18next";


export const client = hc<ApiRoutes>("/", {
  fetch: (req, init) =>
    fetch(req, {
      ...init,
      // headers: {
      //   'accept-language': i18next.language,
      // }
      // credentials: "include",
    })
})



export async function f<T>(clientResponse: () => Promise<ClientResponse<T, number, "json">>) {

  const res = await clientResponse()
  if (!res.ok) {
    const error = await res.text()
    const [message, cause] = error.split("::")

    const Err: SERVER_ERROR = {
      message: message || res.statusText || "server_error",
      status: res.status || 500,
      cause,
    }
    throw Err

  }
  const data = await res.json();
  return data
}