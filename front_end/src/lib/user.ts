import { useState } from 'react'
import { BOOK, RENTALS, USER, WAIT_LIST } from '../../../@types/types'

export const useUser = () => useState(user)

export const saveUserData = (user: user) => {
  const string = JSON.stringify(user)
  // if (user.stayedIn)
  localStorage.setItem("USER", string);
  // else sessionStorage.setItem("USER", string)
}
export const deleteUserData = () => {
  localStorage.removeItem("USER");
}

const returnUserData = () => {
  const inLocalStorage = localStorage.getItem('USER')
  if (inLocalStorage) return JSON.parse(inLocalStorage) as user;
  const inSessionStorage = sessionStorage.getItem('USER')
  if (inSessionStorage) return JSON.parse(inSessionStorage) as user;
  return null

}

export const newUserData = (oldData: user) => ({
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
  rentalsHistory(rental: Partial<RENTALS["client"]>) {
    if (oldData.info?.rental_history.find((e) => e._id === rental._id))
      oldData.info.rental_history = oldData.info.rental_history.map(e => {
        return e._id === rental._id ? {
          ...e,
          ...rental
        } : e
      });
    else oldData.info?.rental_history.push(rental as RENTALS["client"])
    return { ...oldData }

  },
  overRideHistory(rental: RENTALS["client"][]) {
    console.log("🚀 ~ overRideHistory ~ rental:", rental)
    oldData.info!.rental_history = rental
    return { ...oldData }
  },
  addAdresse(coords: USER["storedData"]["addresses"]["list"][number], active_address: string | undefined) {
    if (oldData.info?.addresses?.list)
      oldData.info?.addresses.list.unshift(coords);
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
    if (active_address)
      oldData.info!.addresses.active_address = active_address
    return { ...oldData }
  },
  deleteAdresse(id: string): user {
    const newAdresseList = oldData.info!.addresses.list.filter(e => {
      return e.id !== id
    })
    oldData.info!.addresses.list = newAdresseList
    if (oldData.info?.addresses.active_address === id)
      oldData.info!.addresses.active_address = newAdresseList.length ? newAdresseList[0].id : ""
    return { ...oldData }
  },
  RentsStats(newStats: user["rentingStats"]) {
    // if (newStats?.toString() !== oldData?.rentingStats?.toString()) {
    oldData.rentingStats = newStats
    return { ...oldData }
    // }
  },
  waitList(waitingList: WAIT_LIST["client"]) {
    if (oldData.info?.waitList) oldData.info.waitList.unshift(waitingList)
    oldData.info!.waitList = [waitingList]
    return { ...oldData }
  },
  bookMarks(book_id: string) {
    oldData.info!.bookMarks ||= []
    if (!oldData.info?.bookMarks.includes(book_id))
      oldData.info!.bookMarks.unshift(book_id);
    else oldData.info.bookMarks = oldData.info.bookMarks.filter(e => e !== book_id)
    // console.log("🚀 ~ bookMarks ~ oldData.info.bookMarks:", oldData.info.bookMarks)
    return { ...oldData }
  }
})

export const user: user = returnUserData() ||  {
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
  rentingStats?: {
    concurrentRentes: number;
    rentsInPeriod: number;

  },
  // waitList?: WAIT_LIST["client"][]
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

