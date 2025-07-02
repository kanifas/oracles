import { ROLE } from '@/shared/constants'

export const isClient = (): boolean => {
  if (typeof window !== 'undefined') {
    const currentRole = localStorage.getItem('role');
    return currentRole === ROLE.CLIENT
  } else {
    return false
  }
}

export const isExpert = (): boolean => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('role') === ROLE.EXPERT
  } else {
    return false
  }
}

export const isClientByValue = (value: string): boolean => {
  if (typeof window !== 'undefined') {
    return value === ROLE.CLIENT
  } else {
    return false
  }
}

export const isExpertByValue = (value: string): boolean => {
  if (typeof window !== 'undefined') {
    return value === ROLE.EXPERT
  } else {
    return false
  }
}

export const setRole = (role: string | null): void => {
  if (typeof window !== 'undefined') {
    if (role !== ROLE.CLIENT && role !== ROLE.EXPERT) {
      return
    }
    localStorage.setItem('role', role)
  }
}

export const getRole = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('role')
  } else {
    return null
  }
}

export const removeRole = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('role')
  }
}

export const hasRole = (): boolean => {
  return isClient() || isExpert()
}

