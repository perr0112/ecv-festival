/**
 * @file Format user data
 */

import type { User } from "../../types"

export const formatIdentity = (user: User) => {
  return `${user.firstname} ${user.lastname}`
}

export const formatPhoneNumber = (user: User) => {
  console.log("u", user)
  return `+${user.countryCallingCode}${user.phoneNumber}`
}
