'use client'

import { FC, useEffect, useState } from 'react'
import { Button, Chips, Icon } from '@/shared/ui'

import { USER_NAV_LINKS } from '@/shared/constants'
import { isExpert } from '@/shared/utils'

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

interface IProps {
  expertId?: number,
  onChoice?: (div: string) => void
}

const UserAside:FC<IProps> = ({
  expertId,
  onChoice = () => {}
}) => {
  const [currentKey, setCurrentKey] = useState(USER_NAV_LINKS.BALANCE)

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
          <Chips color={currentKey === key ? '#6D5390' : '#eeecea'}>
            <div style={{color: currentKey === key ? '#fcf9f7' : '#1e1d2b'}}>
              {name}
            </div>
          </Chips>
        </div>
      ))}

      {isExpert() && expertId && (
        <div className="hidden md:block">
          <Icon type='verticalThreeDots' color='black' size={32} />
          <Button
            compact inline
            href={`/experts/${expertId}`}
            style={{marginRight: 'auto', marginTop: 17,  background: 'rgb(238 236 232)', color: '#000'}}
          >
            Моя страница
          </Button>
        </div>
      )}
    </nav>
  )
}

export default UserAside
