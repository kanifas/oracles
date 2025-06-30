'use client'

import { FC } from 'react'
import { IExpert } from '@/shared/types';
import { ExpertFutureSessionCard } from '@/shared/ui';

interface IProps {
  schedule: IExpert['schedule']
}

const ExpertFutureSessions: FC<IProps> = ({ schedule }) => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Предстоящие консультации
      </h2>

      {schedule.map(scheduleRecord => (
        <ExpertFutureSessionCard key={scheduleRecord.id} scheduleRecord={scheduleRecord} />
      ))}

      {/* {expertId === 1743 && (
        <ExpertFutureSessionCard scheduleRecord={} />
      )}

      {expertId === 1708 && (
        <ExpertFutureSessionCard
          expertId={expertId}
          clientId={1704}
         />
      )}

      {expertId === 1657 && (
        <ExpertFutureSessionCard
          expertId={expertId}
          clientId={1388}
        />
      )} */}
    </div>
  )
}

export default ExpertFutureSessions
