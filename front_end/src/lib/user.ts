import { useState } from 'react'
import { bookDetails } from '../../../types'


export const useUser = () => useState(user)

const user: user = {
  auth: {
    status: 'loggedOut',
    userInfo: undefined,
    login(userInfo: userInfo) {
      user.auth.userInfo = userInfo
      user.auth.status = 'loggedIn'
      return Object.create(user)
    },
    logout() {
      user.auth.userInfo = undefined
      user.auth.status = 'loggedOut'
      return undefined
    },
  },
  preferences: {
    primaryGenres: []
  },
  bookRead_ids: [],
  updatePreferences: (t: keyof user["preferences"], p: user["preferences"][typeof t][0]) => {
    // if (user.preferences[t].includes(p)) {
    //   user.preferences[t] = user.preferences[t].filter((it) => it !== p)
    // } else {
    //   user.preferences[t].push(p)
    // }
    console.log("🚀 ~ user.preferences.primaryGenres:", user.preferences.primaryGenres)
    user.preferences.primaryGenres = user.preferences.primaryGenres.length ? [] : [p]
    return Object.create(user)
  }
}

interface user {
  auth: {
    status: 'loggedIn' | 'loggedOut'
    userInfo: userInfo | undefined,
    login: (userInfo: userInfo) => user,
    logout: () => undefined,
  }
  bookRead_ids: string[]
  bookReading_id?: string
  preferences: {
    primaryGenres: bookDetails["primaryGenres"]
  },
  updatePreferences: (t: keyof user["preferences"], p: user["preferences"][typeof t][0]) => user
  // updatePreferences: (preferences: Preferences) => {
  // }
}


interface userInfo {
  userName: string
  email: string
  token: string
  password: string
  ageDate: string
  userLang?: string
  FavBooks?: string[],
  limits?: {
    ordersLeft: number
    maxOrders: number
  }
}