'use client'

import { FC } from 'react'
import { IExpert } from '@/shared/types';
import { ExpertFutureSessionCard } from '@/shared/ui';

interface IProps {
  expertId: number
  sessions: IExpert['schedule']
}

const ExpertFutureSessions: FC<IProps> = ({ expertId, sessions }) => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Предстоящие консультации
      </h2>

      {
        sessions.length === 0
        ? (
          <div className="text-[#858493] text-sm leading-4">
            В данный момент у вас нет консультаций.
          </div>
        )
        : (
          <div className="flex flex-col gap-4">
            {sessions.map(session => (
              <ExpertFutureSessionCard key={session.id} expertId={expertId} session={session} />
            ))}
          </div>
        )
      }
    </div>
  )
}

export default ExpertFutureSessions
