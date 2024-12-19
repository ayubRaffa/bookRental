import { useState } from 'react'
import { bookDetails } from '../../../types'
import { z } from 'zod'
import { userClientSchema } from '../../../schema/user'

export type userInfo = z.infer<typeof userClientSchema>

export const useUser = () => useState(user)


export const user: user = {
  status: 'visiter',
  stayedIn: false,
  info: undefined,
  login(userInfo: userInfo, stayedIn: boolean) {
    // user.status = "loggedIn"
    // user.info = userInfo
    return { ...user, status: "loggedIn", info: userInfo, stayedIn }
  },
  verifying(userInfo: userInfo) {
    // user.status = "verifying"
    // user.info = userInfo
    return { ...user, status: "verifying", info: userInfo, stayedIn: false }

  },
  logout() {
    return { ...user, status: "loggedOut", info: undefined }
  },
  visitor() {
    return { ...user, status: "visiter", info: undefined }
  },
  havingAccount() {
    return { ...user, status: "loggedOut", info: undefined }
  },
  preferences: {
    primaryGenres: []
  },
  // bookRead_ids: [],
  updatePreferences: (t: keyof user["preferences"], p: user["preferences"][typeof t][0]) => {
    user.preferences.primaryGenres = [p]
    return Object.create(user)
  }
}

interface user {
  status: 'loggedIn' | 'loggedOut' | 'verifying' | 'visiter'
  stayedIn: boolean
  info: userInfo | undefined,
  login: (userInfo: userInfo, stayedIn: boolean) => user,
  havingAccount: () => user,
  logout: () => user,
  visitor: () => user,
  verifying: (userInfo: userInfo) => user
  preferences: {
    primaryGenres: bookDetails["primaryGenres"]
  },
  updatePreferences: (t: keyof user["preferences"], p: user["preferences"][typeof t][0]) => user
  // updatePreferences: (preferences: Preferences) => {
  // }
}


