import type { Env } from "hono";
import { SUBSCRIPTION } from "../@types/types";

// import type { Session, User } from "lucia";

export default interface context extends Env {
  Variables: {
    subscription: SUBSCRIPTION["results"],
    clientAddress: string | undefined
  },
}