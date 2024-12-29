import { client, fetch } from "../hcClient";
import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { SERVER_ERROR, USER } from "../../../../types";




export const SignUpMutationFn = (newUser: USER["signUpMutation"]) =>
  fetch(async () => await client.api.user["register"].$put({
    form: newUser
  }))

export const VerifyUserMutationFn = (newUser: USER["verifyMutation"]) =>
  fetch(async () => await client.api.user["verify"].$post({
    form: newUser
  }))
export const ResendUserMutationFn = (email: string) =>
  fetch(async () => await client.api.user["resendValidationEmail"].$post({
    form: { email }
  }))

export const UserSigninMutationFn = (user: USER["signInMutation"]) =>
  fetch(async () => await client.api.user["signin"].$post({
    form: user
  }))


export const UserResetPassMutationFn = (user: USER["signInMutation"]) =>
  fetch(async () => await client.api.user["ResetPassword"].$post({
    form: user
  }))

export const UserDataUpdateMutationFn = ({ token, user }: { user: Omit<USER["update"], "validation">, token: string }) =>
  fetch(async () => await client.api.auth.updateUser.updateInfo.$post({
    form: user
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))