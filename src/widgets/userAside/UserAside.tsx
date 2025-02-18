'use client'

import { FC, useEffect, useState } from 'react'
import { Chips } from '@/shared/ui'

interface IProps {
  onChoice?: (div: string) => void
}

import { USER_NAV_LINKS } from '@/shared/constants/constants'

const data = [
  {
    key: USER_NAV_LINKS.BALANCE,
    name: 'Баланс',
  },
  {
    key: USER_NAV_LINKS.SESSIONS,
    name: 'Консультации',
  },
  {
    key: USER_NAV_LINKS.PROFILE,
    name: 'Профиль',
  },
]

const UserAside:FC<IProps> = ({
  onChoice = () => {}
}) => {
  const [currentKey, setCurrentKey] = useState(USER_NAV_LINKS.PROFILE)

  useEffect(() => {
    onChoice(currentKey)
  }, [currentKey, onChoice])

  return (
    <nav className="text-brand-white flex md:flex-col gap-5">
      {data.map(({ key, name }) => (
        <div
          key={key}
          className="inline-block"
          onClick={() => setCurrentKey(key)}
        >
          <Chips color={currentKey === key ? '#1e1d2b' : '#eeecea'}>
            <div style={{color: currentKey === key ? '#fcf9f7' : '#1e1d2b'}}>
              {name}
            </div>
          </Chips>
        </div>
      ))}
    </nav>
  )
}

export default UserAside
