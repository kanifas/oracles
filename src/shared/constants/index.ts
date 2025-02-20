export const API = {
  LOGIN: `${process.env.NEXT_PUBLIC_API_URL}/login`,
  LOGOUT: `${process.env.NEXT_PUBLIC_API_URL}/logout`,
  GET_CODE: `${process.env.NEXT_PUBLIC_API_URL}/get-code`,
  GET_CATEGORIES: `${process.env.NEXT_PUBLIC_API_URL}/categories`,
  GET_SPECIALITIES: `${process.env.NEXT_PUBLIC_API_URL}/specialties`,
  GET_CLIENT: `${process.env.NEXT_PUBLIC_API_URL}/clients`,
  GET_EXPERT: `${process.env.NEXT_PUBLIC_API_URL}/experts`,
  GET_CLIENT_AVATAR: `${process.env.NEXT_PUBLIC_API_URL}/clients/avatar`,
  GET_EXPERT_AVATAR: `${process.env.NEXT_PUBLIC_API_URL}/experts/avatar`,
  GET_EXPERT_VOICE: `${process.env.NEXT_PUBLIC_API_URL}/experts/voice`,
  GET_EXPERTS: `${process.env.NEXT_PUBLIC_API_URL}/experts/list`,
  GET_META: `${process.env.NEXT_PUBLIC_API_URL}/meta`,
}

export const ROUTS = {
  LOGIN: '/login',
  PROFILE: '/profile',
  EXPERTS: '/experts',
  SERVICES: '/services'
}

export const USER_NAV_LINKS = {
  BALANCE: 'balance',
  SESSIONS: 'sessions',
  PROFILE: 'profile',
}

export const ROLE = {
  CLIENT: 'CLIENT',
  EXPERT: 'EXPERT'
}

export const NOTIFICTATION_METHOD = {
  PHONE_SESSIONS: 'PHONE_SESSIONS',
  EMAIL_SESSIONS: 'EMAIL_SESSIONS',
  PHONE_SCHEDULED_SESSIONS: 'PHONE_SCHEDULED_SESSIONS',
  EMAIL_SCHEDULED_SESSIONS: 'EMAIL_SCHEDULED_SESSIONS',
  PHONE_BALANCE: 'PHONE_BALANCE',
  EMAIL_BALANCE: 'EMAIL_BALANCE',
}
