'use client'

import { FC } from 'react'
// import { IExpert } from '@/shared/types';
import { ExpertFutureSessionCard } from '@/shared/ui';

interface IProps {
  expertId: number
  // sessions: IExpert['schedule']
}

const ExpertFutureSessions: FC<IProps> = ({ expertId, /* sessions*/ }) => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Предстоящие консультации
      </h2>

      {expertId === 1743 && (
        <ExpertFutureSessionCard
          expertId={expertId}
          clientId={1695}
          /*session={session}*/
        />
      )}

      {expertId === 1708 && (
        <ExpertFutureSessionCard
          expertId={expertId}
          clientId={1704}
          /*session={session}*/
        />
      )}

      {expertId === 1657 && (
        <ExpertFutureSessionCard
          expertId={expertId}
          clientId={1388}
          /*session={session}*/
        />
      )}
    </div>
  )
}

export default ExpertFutureSessions
