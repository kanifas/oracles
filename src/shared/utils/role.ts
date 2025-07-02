import { ROLE } from '@/shared/constants'

const isCSR = typeof window !== 'undefined';

export const isClient = (): boolean => {
  if (!isCSR) {
    return false
  }
  const currentRole = localStorage.getItem('role');
  return currentRole === ROLE.CLIENT
}

export const isExpert = (): boolean => {
  if (!isCSR) {
    return false
  }
  return localStorage.getItem('role') === ROLE.EXPERT
}

export const isClientByValue = (value: string): boolean => {
  if (!isCSR) {
    return false
  }
  return value === ROLE.CLIENT
}

export const isExpertByValue = (value: string): boolean => {
  if (!isCSR) {
    return false
  }
  return value === ROLE.EXPERT
}

export const setRole = (role: string | null): void => {
  if (!isCSR) {
    return
  }
  if (role !== ROLE.CLIENT && role !== ROLE.EXPERT) {
    return
  }
  localStorage.setItem('role', role)
}

export const getRole = (): string | null => {
  if (!isCSR) {
    return null
  }

  return localStorage.getItem('role')
}

export const removeRole = (): void => {
  if (!isCSR) {
    return
  }
  localStorage.removeItem('role')
}

export const hasRole = (): boolean => {
  return isClient() || isExpert()
}

