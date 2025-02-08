import { client, f } from "../hcClient";
import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { SERVER_ERROR, USER } from "../../../../types";
import { useRouteContext } from "@tanstack/react-router";
import { t } from "i18next";




export const SignUpMutationFn = (newUser: USER["signUpMutation"]) =>
  f(async () => await client.api.user["register"].$put({
    form: newUser
  }))

export const VerifyUserMutationFn = (newUser: USER["verifyMutation"]) =>
  f(async () => await client.api.user["verify"].$post({
    form: newUser
  }))
export const ResendUserMutationFn = (email: string) =>
  f(async () => await client.api.user["resendValidationEmail"].$post({
    form: { email }
  }))

export const UserSigninMutationFn = (user: USER["signInMutation"]) =>
  f(async () => await client.api.user["signin"].$post({
    form: user
  }))


export const UserResetPassMutationFn = (user: USER["signInMutation"]) =>
  f(async () => await client.api.user["ResetPassword"].$post({
    form: user
  }))

export const UserDataUpdateMutationFn = ({ token, user }: { user: Omit<USER["update"], "validation">, token: string }) =>
  f(async () => await client.api.auth.updateUser.updateInfo.$post({
    form: user
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))
export const UserAddAddressMutationFn = ({ token, coords, isActive }: { coords: Omit<USER["storedData"]["addresses"]["list"][number], 'id'>, token: string, isActive: boolean }) =>
  f(async () => await client.api.auth.updateUser.Adresses.add.$put({
    json: {
      address: coords,
      isActive
    }
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))
export const UserUpdateAdressesMutationFn = ({ token, coords, active_Address_id }: { coords?: Omit<USER["storedData"]["addresses"]["list"][number], 'city' | 'state'>, token: string, active_Address_id?: string }) => {
  return f(async () => await client.api.auth.updateUser.Adresses.update.$post({
    json: {
      coords,
      active_Address_id
    }
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))
}
export const UserDeleteAdressesMutationFn = ({ token, id }: { id: string, token: string }) =>
  f(async () => await client.api.auth.updateUser.Adresses.delete.$delete({
    json: {
      id
    }
  },
    {
      headers: {
        // Credential: "include",
        authorization: `Bearer ${token}`
      }
    }
  ))



export const bookRentFn = ({ token, book_id, swapWith_id, deliveryNote, droppingDate }: { swapWith_id: string | null, droppingDate: string, deliveryNote: string, swap?: boolean, book_id: string, token: string }) => {
  if (!droppingDate) throw new Error("pick a return date")

  return f(async () => await client.api.auth.subscriber.rentals.borrow.$put({
    json: {
      book_id,
      droppingDate,
      deliveryNote,
      swapWith_id
    }
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))
}
export const bookReturnFn = ({ token, copy_id, rent_id, returnDate, swap = false }: { rent_id?: string, returnDate?: string, swap?: boolean, copy_id?: string, token: string }) => {
  //todo
  if (!returnDate) throw new Error(t("pick a return date"))
  return f(async () => await client.api.auth.subscriber.rentals.return.$post({
    json: {
      returnDate,
      copy_id,
      rent_id,
      swap
    }
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))
}
export const CancelBorrowFn = ({ token, rent_id, cancelReason }: { cancelReason: string, rent_id?: string, token: string }) => {
  return f(async () => await client.api.auth.subscriber.rentals.cancel.$post({
    json: {
      rent_id,
      cancelReason
    }
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))
}
export const JoinWaitLitFn = ({ book_id, token }: { book_id: string, token: string }) => {
  return f(async () => await client.api.auth.waitList.add.$post({
    json: {
      book_id
    }
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))
}
export const saveBookFn = ({ book_id, token }: { book_id: string, token?: string }) => {
  return f(async () => await client.api.auth.bookMarks.add.$post({
    json: {
      book_id
    }
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))
}
export const removeBookFn = ({ book_id, token }: { book_id: string, token?: string }) => {
  return f(async () => await client.api.auth.bookMarks.remove.$delete({
    json: {
      book_id
    }
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))
}


