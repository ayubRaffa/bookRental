import { useState } from 'react'
import { bookDetails } from '../../../types'
import { z } from 'zod'
import { userClientSchema } from '../../../schema/user'

type userInfo = z.infer<typeof userClientSchema>

export const useUser = () => useState(user)


export const user: user = {
  status: 'loggedOut',
  info: undefined,
  login(userInfo: userInfo) {
    // user.status = "loggedIn"
    // user.info = userInfo
    return { ...user, status: "loggedIn", info: userInfo }
  },
  verifying(userInfo: userInfo) {
    // user.status = "verifying"
    // user.info = userInfo
    return { ...user, status: "verifying", info: userInfo }

  },
  logout() {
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
  status: 'loggedIn' | 'loggedOut' | 'verifying'
  info: userInfo | undefined,
  login: (userInfo: userInfo) => user,
  logout: () => user,
  verifying: (userInfo: userInfo) => user
  preferences: {
    primaryGenres: bookDetails["primaryGenres"]
  },
  updatePreferences: (t: keyof user["preferences"], p: user["preferences"][typeof t][0]) => user
  // updatePreferences: (preferences: Preferences) => {
  // }
}


