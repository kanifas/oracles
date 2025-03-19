function createPromiseManipulator() {
  type TObj = {state: 'pending'|'fullfilled'|'rejected'}
  const obj: TObj = {
    state: 'pending'
  }
  let stateProxy: TObj;
  return {
    promise: new Promise((resolve, reject) => {
      stateProxy = new Proxy(obj, {
        set(obj: Record<keyof TObj, 'pending' | 'fullfilled' | 'rejected'>, prop, value) {
          if (value === 'fullfilled') {
            resolve(true)
          }
          if (value === 'rejected') {
            reject(false)
          }
          //obj[prop] = value
          return true
        }
      })
    }),
    resolve() {
      stateProxy.state = 'fullfilled'
    },
    reject() {
      stateProxy.state = 'rejected'
    }
  }
}

export default createPromiseManipulator