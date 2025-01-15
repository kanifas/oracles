'use client'

import { FC } from 'react'

const FutureSessions: FC = () => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Назначенные консультации
      </h2>

      <div className="text-[#858493] text-sm leading-4">
        В данный момент у вас нет забронированных консультаций.
      </div>
    </div>
  )
}

export default FutureSessions
