import { useState } from 'react'
import { bookDetails } from '../../../types'
import { z } from 'zod'
import { userInfoSchema } from '../../../schema/user'

type userInfo = z.infer<typeof userInfoSchema>

export const useUser = () => useState(user)


const user: user = {
  auth: {
    status: 'loggedOut',
    userInfo: undefined,
    login(userInfo: userInfo) {
      if (!userInfo.token) {
        user.auth.userInfo = undefined
        user.auth.status = "verifying"
      } else {
        user.auth.userInfo = userInfo
        user.auth.status = 'loggedIn'
      }
      return Object.create(user)
    },
    verifying(userInfo: userInfo) {
      user.auth.userInfo = userInfo
      user.auth.status = "verifying"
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
  auth: ({
    status: 'loggedIn'
    userInfo: userInfo,
  } | {
    status: 'loggedOut'
    userInfo: undefined,
  } | {
    status: 'verifying'
    userInfo: { email: string },
  }) & {
    login: (userInfo: userInfo) => user,
    logout: () => undefined,
    verifying: (userInfo: userInfo) => user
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


