export const formateBirthday = (date: string): string => {
  if (date && /\d\d\d\d-\d\d-\d\d/.test(date)) {
    return date.split('-').reverse().join('.')
  }
  return date
}

export const unformateBirthday = (date: string): string => {
  if (date && /\d\d.\d\d.\d\d\d\d/.test(date)) {
    return date.split('.').reverse().join('-')
  }
  return date
}

export { default as createPromiseManipulator } from './promiseManipulator'
export { isClient, isExpert, isClientByValue, isExpertByValue, getRole, setRole, removeRole, hasRole } from './role'
export { isOnline } from './expert'
