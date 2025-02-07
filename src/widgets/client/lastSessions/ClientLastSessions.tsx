'use client'

import { FC } from 'react'
import { IClient } from '@/shared/types'

type IProps = Pick<IClient, 'lastSessions'>

const ClientLastSessions: FC<IProps> = ({ /*lastSessions,*/}) => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Предыдущие сеансы
      </h2>

      <div className="text-[#858493] text-sm leading-4">
        Здесь вы сможете найти всю историю ваших консультаций и дать собственную оценку работы экспертов.
      </div>
    </div>
  )
}

export default ClientLastSessions
