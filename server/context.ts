import type { Env } from "hono";

// import type { Session, User } from "lucia";

export default interface Context extends Env {
  Variables: {
    user_id: string | null;
    token: string | null;
  },
}
// type Bindings = {
//   MY_KV: KVNamespace

// }