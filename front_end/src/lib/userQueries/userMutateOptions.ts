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

export const useReactMutation = <T, D>(options: UseMutationOptions<T, SERVER_ERROR, D, unknown> = {}) => {

  return useMutation<T, SERVER_ERROR, D>({
    ...options,
  })
}
