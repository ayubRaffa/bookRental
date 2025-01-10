import { useState } from 'react'
import { BOOK, USER } from '../../../types'



export const useUser = () => useState(user)

export const saveUserData = (user: user) => {
  const string = JSON.stringify(user)
  if (user.stayedIn) localStorage.setItem("USER", string);
  else sessionStorage.setItem("USER", string)
}

const returnUserData = () => {
  const inLocalStorage = localStorage.getItem('USER')
  if (inLocalStorage) return JSON.parse(inLocalStorage) as user;
  const inSessionStorage = sessionStorage.getItem('USER')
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
  },
  booksReads(value: string): user {
    if (oldData.info?.rental_history.booksRead.includes(value))
      oldData.info.rental_history.booksRead = oldData.info.rental_history.booksRead.filter(e => e !== value);
    else oldData.info?.rental_history.booksRead?.push(value)
    return { ...oldData }
  },
  booksReading(value: string): user {
    if (oldData.info?.rental_history.booksReading?.includes(value))
      oldData.info.rental_history.booksReading = oldData.info.rental_history.booksReading.filter(e => e !== value);
    else oldData.info?.rental_history.booksReading?.push(value)
    return { ...oldData }
  },
  addAdresse(coords: USER["storedData"]["addresses"]["list"][number], active_address: string | undefined) {
    if (oldData.info?.addresses?.list)
      oldData.info?.addresses.list.push(coords);
    else oldData.info!.addresses = { list: [coords] }
    if (active_address)
      oldData.info!.addresses.active_address = active_address
    return { ...oldData }
  },
  updateAdresse({ active_address, coords }: { coords?: Partial<USER["storedData"]["addresses"]["list"][number]>, active_address: string | undefined }): user {
    if (coords)
      oldData.info!.addresses.list = oldData.info!.addresses.list.map((a) => {
        return a.id === coords.id ? {
          ...a,
          ...(coords.unit && { unit: coords.unit }),
          ...(coords.street1 && { street1: coords.street1 }),
        } : a
      })
    console.log("🚀 ~ oldData.info!.addresses.list=oldData.info!.addresses.list.map ~ oldData.info!.addresses.list:", oldData.info!.addresses.list)
    if (active_address)
      oldData.info!.addresses.active_address = active_address
    return { ...oldData }
  },
  deleteAdresse(id: string): user {
    const newAdresse = oldData.info!.addresses.list.filter(e => {
      return e.id !== id
    })
    oldData.info!.addresses.list = newAdresse
    return { ...oldData }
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

interface user {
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

