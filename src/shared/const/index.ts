export default {
  ROUTS: {
    ACCOUNT: '/account',
  },

  API: {
    LOGIN: `${process.env.NEXT_PUBLIC_API_URL}/login`,
    LOGOUT: '/logout',
    GET_CODE: `${process.env.NEXT_PUBLIC_API_URL}/get-code`,
    GET_CATEGORIES: `${process.env.NEXT_PUBLIC_API_URL}/categories`,
    GET_SPECIALITIES: `${process.env.NEXT_PUBLIC_API_URL}/specialties`,
    GET_CLIENT: `${process.env.NEXT_PUBLIC_API_URL}/clients`,
    GET_CLIENT_AVATAR: `${process.env.NEXT_PUBLIC_API_URL}/clients/avatar`,
    GET_EXPERT: `${process.env.NEXT_PUBLIC_API_URL}/experts`,
    GET_EXPERTS: `${process.env.NEXT_PUBLIC_API_URL}/experts/list`,
  }
} as const

export const USER_NAV_LINKS = {
  BALANCE: 'balance',
  SESSIONS: 'sessions',
  PROFILE: 'profile',
}
