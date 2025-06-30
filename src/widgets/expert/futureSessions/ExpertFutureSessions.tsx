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
    </div>
  )
}

export default ExpertFutureSessions
