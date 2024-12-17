import { z } from "zod";
import { userMutationSchema, UserResendEmailMutationSchema, UserSigninMutationSchema, verifyUserMutationSchema } from "../../../schema/user";
import { client, fetch } from "./hcClient";
import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { RequestsError } from "@/components/errs/Err";



export const SignUpMutationFn = (newUser: z.infer<typeof userMutationSchema>) =>
  fetch(async () => await client.api.user["register"].$put({
    form: newUser
  }))

export const VerifyUserMutationFn = (newUser: z.infer<typeof verifyUserMutationSchema>) =>
  fetch(async () => await client.api.user["verify"].$post({
    form: newUser
  }))
export const ResendUserMutationFn = (email: string) =>
  fetch(async () => await client.api.user["resendEmail"].$post({
    form: { email }
  }))

export const UserSigninMutationFn = (user: z.infer<typeof UserSigninMutationSchema>) =>
  fetch(async () => await client.api.user["signin"].$post({
    form: user
  }))

export const useReactMutation = <T, D>(options: UseMutationOptions<T, RequestsError, D, unknown> = {}) => {
  // const { dispatch, user } = useContext(AuthContext)
  // const { t } = useTranslation()

  const mutation = useMutation<T, RequestsError, D>({
    ...options,
    // onError: (error, variables, context) => {
    // if (options.onError) {
    //   if (error.response?.status !== 491) {
    //     options.onError(error, variables, context)
    //   }
    // }
    // if (error.response?.status === 491) {
    //   if (dispatch && user) dispatch({ type: 'LOGOUT' })
    // }
    // showErrorModel(error.response, user)
    // },
  })
  // if (mutation.isError && mutation.error.response) mutation.error.response.data ||= { error: t('error.error', 'system error') }

  return mutation
}
