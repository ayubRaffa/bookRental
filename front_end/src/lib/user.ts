import { useState } from 'react'
import { BOOK, USER } from '../../../types'



export const useUser = () => useState(user)

export const saveUserData = (user: user) => {
  const string = JSON.stringify(user)
  if (user.stayedIn) localStorage.setItem("user", string);
  else sessionStorage.setItem("user", string)
}

const returnUserData = () => {
  const inLocalStorage = localStorage.getItem('user')
  if (inLocalStorage) return JSON.parse(inLocalStorage) as user;
  const inSessionStorage = sessionStorage.getItem('user')
  if (inSessionStorage) return JSON.parse(inSessionStorage) as user;
  return null

}

export const updateUser = (oldData: user) => ({
  login(userInfo: USER["client"], stayedIn: boolean): user {
    return { info: userInfo, status: "loggedIn", stayedIn, preferences: oldData.preferences }
  },
  verify(userInfo: USER["client"]): user {
    return { info: userInfo, status: "verifying", stayedIn: false, preferences: oldData.preferences }
  },
  logout(): user {
    return { ...user, status: "loggedOut", info: undefined }
  },
  visitor(): user {
    return { ...user, status: "visiter", info: undefined }
  },
  preference(key: keyof user["preferences"], value: user["preferences"][typeof key][0]): user {
    if (oldData.preferences[key].includes(value))
      oldData.preferences[key] = oldData.preferences[key].filter(e => e !== value);
    else oldData.preferences[key].push(value)
    return { ...oldData }
  },
  info(key: keyof USER["client"], value: USER["client"][typeof key]): user {
    // const a = oldData.info as user
    return {
      ...oldData,
      info: {
        ...oldData.info as USER["client"],
        [key]: value
      }
    }
  }
})

export const user: user = returnUserData() || {
  status: 'visiter',
  stayedIn: false,
  info: undefined,
  preferences: {
    primaryGenres: []
  },
}

interface user  {
  stayedIn: boolean
  status: 'loggedIn' | 'loggedOut' | 'verifying' | 'visiter'
  info: USER["client"] | undefined,
  preferences: {
    primaryGenres: BOOK["details"]["primaryGenres"]
  },
}

// interface loggedInUser {
//   stayedIn: boolean
//   status: 'loggedIn' | 'verifying'
//   info: USER["client"],
//   preferences: {
//     primaryGenres: BOOK["details"]["primaryGenres"]
//   },
// }
// interface loggedOutUser {
//   stayedIn: boolean
//   status: 'loggedOut' | 'visiter'
//   info: undefined,
//   preferences: {
//     primaryGenres: BOOK["details"]["primaryGenres"]
//   },
// }

