'use client'

import { FC } from 'react'
import { IExpert } from '@/shared/types'
type IProps = Pick<IExpert, 'futureSessions'>

const ExpertFutureSessions: FC<IProps> = ({ /*futureSessions,*/ }) => {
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

export default ExpertFutureSessions
