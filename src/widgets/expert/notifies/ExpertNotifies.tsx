'use client'

import { FC, useState, memo } from 'react'
import { NOTIFICTATION_METHOD } from '@/shared/constants'
import clsx from 'clsx'

interface IProps {
  defaultValues: string[]
  onChange: (arg: string[]) => void
}

const data: Record<string, Array<{key: string, val: string}>> = {
  "Уведомления на почту": [
    {
      key: NOTIFICTATION_METHOD.EMAIL_SCHEDULED_SESSIONS,
      val: 'О назначенных консультациях'
    },
    {
      key: NOTIFICTATION_METHOD.EMAIL_BALANCE,
      val: 'Об изменении баланса'
    }
  ],

  "Уведомления на телефон": [
    {
      key: NOTIFICTATION_METHOD.PHONE_SCHEDULED_SESSIONS,
      val: 'О назначенных консультациях'
    },
    {
      key: NOTIFICTATION_METHOD.PHONE_BALANCE,
      val: 'Об изменении баланса'
    }
  ]
}

const ExpertNotifies: FC<IProps> = ({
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
      {Object.keys(data).map((title: string, index: number) => (
        <div key={title}>
          <h2 className="text-xl leading-none font-serif mb-4">
            {title}
          </h2>

          <div className={clsx(
            'flex flex-wrap gap-4 items-center',
            index === 0 && 'mb-10'
          )}>
            {data[title].map(({key, val}) => (
              <div
                key={key}
                onClick={() => onClick(key)}
                className="
                  text-nowrap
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
                  background: keys.includes(key) ? '#6d974c' : '#f0e7e1',
                  color: keys.includes(key) ? '#ffffff' : '#1e1d2b'
                }}
              >
                {val}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default memo(ExpertNotifies)
