import { z } from "zod";
import { userMutationSchema, UserSigninMutationSchema, verifyUserMutationSchema } from "../../../schema/user";
import { client, fetch } from "./hcClient";


export const SignUpMutationFn = (newUser: z.infer<typeof userMutationSchema>) =>
  fetch(async () => await client.api.user["register"].$put({
    form: newUser
  }))

export const VerifyUserMutationFn = (newUser: z.infer<typeof verifyUserMutationSchema>) =>
  fetch(async () => await client.api.user["verify"].$post({
    form: newUser
  }))

export const UserSigninMutationFn = (user: z.infer<typeof UserSigninMutationSchema>) =>
  fetch(async () => await client.api.user["signin"].$post({
    form: user
  }))