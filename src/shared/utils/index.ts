export const formateBirthday = (date: string | null): string | null => {
  if (date && /\d\d\d\d-\d\d-\d\d/.test(date)) {
    return date.split('-').reverse().join('.')
  }
  return date
}

export const unformateBirthday = (date: string | null): string | null => {
  if (date && /\d\d.\d\d.\d\d\d\d/.test(date)) {
    return date.split('.').reverse().join('-')
  }
  return date
}

export { default as scheduleSlider } from './scheduleSlider'
export { default as createPromiseManipulator } from './promiseManipulator'
export { isClient, isExpert, isClientByValue, isExpertByValue, getRole, setRole, removeRole, hasRole } from './role'
