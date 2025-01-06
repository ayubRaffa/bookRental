import type { Env } from "hono";
import { SUBSCRIPTION } from "../types";

// import type { Session, User } from "lucia";

export default interface Context extends Env {
  Variables: {
    subscription:SUBSCRIPTION["results"]
  },
}
// type Bindings = {
//   MY_KV: KVNamespace

// }