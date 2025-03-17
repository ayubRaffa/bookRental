import { client, f } from "../hcClient";
import { USER } from "../../../../@types/types";



export const GoogleSignUpMutationFn = () => f(() => client.api.social_login.google.$get())
export const callbackSigningMutationFn = (tempId: string) => f(() => client.api.callback[":tempId"].$get({
  param: { tempId }
}))

export const SignUpMutationFn = (newUser: USER["signUpMutation"]) =>
  f(() => client.api.password_login["register"].$put({
    form: newUser
  }))

export const VerifyUserMutationFn = (newUser: USER["verifyMutation"]) =>
  f(() => client.api.password_login["verify"].$post({
    json: newUser
  }))
export const ResendUserMutationFn = (email: string) =>
  f(() => client.api.password_login["resendValidationEmail"].$post({
    json: { email }
  }))

export const UserSigninMutationFn = (user: USER["signInMutation"]) =>
  f(() => client.api.password_login["signin"].$post({
    json: user
  }))


export const UserResetPassMutationFn = (user: USER["signInMutation"]) =>
  f(() => client.api.password_login["ResetPassword"].$post({
    json: user
  }))

export const UserLogoutMutationFn = () =>
  f(() => client.api.password_login["logOut"].$post({
    json: {}
  }))


export const UserDataUpdateMutationFn = ({ user }: { user: Omit<USER["update"], "validation"> }) =>
  f(() => client.api.auth.updateUser.updateInfo.$post({
    form: user
  }
  ))
export const UserAddAddressMutationFn = ({ coords, isActive }: { coords: Omit<USER["storedData"]["addresses"]["list"][number], 'id'>, isActive: boolean }) =>
  f(() => client.api.auth.updateUser.Adresses.add.$put({
    json: {
      address: coords,
      isActive
    }
  }
  ))
export const UserUpdateAdressesMutationFn = ({ coords, active_Address_id }: { coords?: Omit<USER["storedData"]["addresses"]["list"][number], 'city' | 'state'>, active_Address_id?: string }) => {
  return f(() => client.api.auth.updateUser.Adresses.update.$post({
    json: {
      coords,
      active_Address_id
    }
  }
  ))
}
export const UserDeleteAdressesMutationFn = ({ id }: { id: string }) =>
  f(() => client.api.auth.updateUser.Adresses.delete.$delete({
    json: {
      id
    }
  }
  ))



export const bookRentFn = ({ book_id, swapWith_id, deliveryNote, droppingDate }: { swapWith_id: string | null, droppingDate: string, deliveryNote: string, book_id: string }) => {
  //todo
  if (!droppingDate) throw new Error("pick a return date")

  return f(() => client.api.auth.subscriber.rentals.borrow.$put({
    json: {
      book_id,
      droppingDate,
      deliveryNote,
      swapWith_id
    }
  }
  ))
}
export const bookReturnFn = ({ rent_id, returnDate, swap = false }: { rent_id: string, returnDate: string, swap?: boolean }) => {
  return f(() => client.api.auth.subscriber.rentals.return.$post({
    json: {
      returnDate,
      rent_id,
      swap
    }
  }
  ))
}
export const CancelBorrowFn = ({ rent_id, cancelReason }: { cancelReason: string, rent_id: string }) => {
  return f(() => client.api.auth.subscriber.rentals.cancel.$post({
    json: {
      rent_id,
      cancelReason
    }
  }
  ))
}
export const JoinWaitLitFn = ({ book_id }: { book_id: string }) => {
  return f(() => client.api.auth.waitList.add.$post({
    json: {
      book_id
    }
  }
  ))
}
export const saveBookFn = ({ book_id }: { book_id: string }) => {
  return f(() => client.api.auth.bookMarks.add.$post({
    json: {
      book_id
    }
  }
  ))
}
export const removeBookFn = ({ book_id }: { book_id: string }) => {
  return f(() => client.api.auth.bookMarks.remove.$delete({
    json: {
      book_id
    }
  }
  ))
}


