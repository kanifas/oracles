'use client'

import { useEffect } from "react"

const InternetAccessibility = () => {
  useEffect(() => {
    const timerId = setInterval(() => {
      if (!navigator.onLine) {
        document.body.classList.add('internet-is-not-available')
      } else {
        document.body.classList.remove('internet-is-not-available')
      }
    }, 1000);

    return () => clearInterval(timerId)
  }, []);

  return null
}

export default InternetAccessibility