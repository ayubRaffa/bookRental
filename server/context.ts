import type { Env } from "hono";
import { SUBSCRIPTION, USER } from "../@types/types";

// import type { Session, User } from "lucia";

export default interface context extends Env {
  Variables: {
    subscription: SUBSCRIPTION["results"],
    clientAddress: string | undefined,
    jwtPayload: { email: string, _id: string, role: USER["storedData"]["role"] }
  },
}