'use client'

import { FC, useState, memo } from 'react'
import { NOTIFICTATION_METHOD } from '@/shared/constants'

interface IProps {
  defaultValues: string[]
  onChange: (arg: string[]) => void
}

const data = [
  {
    key: NOTIFICTATION_METHOD.PHONE_SESSIONS,
    val: 'На телефон'
  },
  {
    key: NOTIFICTATION_METHOD.EMAIL_SESSIONS,
    val: 'На почту'
  },
]

const ClientNotifies: FC<IProps> = ({
  defaultValues = [],
  onChange = () => {},
}) => {
  const [keys, setKeys] = useState<string[]>(defaultValues)

  const onClick = (key: string) => {
    if (!keys?.includes(key)) {
      const newState = [...keys, key]
      setKeys(newState)
      onChange(newState)
    } else {
      const newState = keys.filter(item => item !== key)
      setKeys(newState)
      onChange(newState)
    }
  }

  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Уведомления о сеансах
      </h2>
      <div className="flex flex-nowrap gap-4 items-center justify-between">
        <div className="flex flex-nowrap gap-4 items-center">
          {data.map(({key, val}) => (
            <div
              key={key}
              onClick={() => onClick(key)}
              className="
                rounded-3xl
                cursor-pointer
                leading-none
                px-[15px]
                pt-[7px]
                pb-[9px]
                text-[15px]
                font-semibold
              "
              style={{
                background: keys.includes(key) ? '#6D5390' : '#f0e7e1',
                color: keys.includes(key) ? '#ffffff' : '#1e1d2b'
              }}
            >
              {val}
            </div>
          ))}
        </div>
          <div
              onClick={() => console.log('save profile')}
              className="
                rounded-3xl
                cursor-pointer
                leading-none
                px-[15px]
                pt-[7px]
                pb-[9px]
                text-[15px]
                font-semibold
              "
              style={{
                background: '#6D5390',
                color: '#ffffff'
              }}
            >
              Сохранить
            </div>
      </div>
    </div>
  )
}

export default memo(ClientNotifies)
