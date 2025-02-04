'use client'

import { FC, useState, memo, useEffect } from 'react'
import { NOTIFICTATION_METHOD } from '@/shared/const'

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

// const expertNotificationMethods = [
//   {
//     key: NOTIFICTATION_METHOD.PHONE_SESSIONS,
//     val: 'На телефон'
//   },
//   {
//     key: NOTIFICTATION_METHOD.EMAIL_ALL,
//     val: 'На почту'
//   },
// ]

const ClientNotifies: FC<IProps> = ({
  onChange = () => {},
  defaultValues = []
}) => {
  const [keys, setKeys] = useState<string[]>(defaultValues)

  const onClick = (key: string) => {
    if (!keys?.includes(key)) {
      setKeys([...keys, key])
    } else {
      setKeys(keys.filter(item => item !== key))
    }
  }

  useEffect(() => {
    onChange(keys)
  }, [keys, onChange])

  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Уведомление о сеансах
      </h2>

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
              background: keys.includes(key) ? '#c36739' : '#fcf9f7',
              color: keys.includes(key) ? '#eeecea' : '#1e1d2b'
            }}
          >
            {val}
          </div>
        ))}
      </div>
    </div>
  )
}

export default memo(ClientNotifies)
