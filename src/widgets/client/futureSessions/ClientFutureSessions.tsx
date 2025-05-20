'use client'

import { FC } from 'react';
import { IClient } from '@/shared/types';
import { ClientFutureSessionCard } from '@/shared/ui';

interface IProps {
  clientId: number
  sessions: IClient['sessions']
}

const ClientFutureSessions: FC<IProps> = ({ clientId, sessions }) => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Назначенные консультации
      </h2>

      {
        sessions.length === 0
        ? (
          <div className="text-[#858493] text-sm leading-4">
            В данный момент у вас нет забронированных консультаций.
          </div>
        )
        : (
          <div className="flex flex-col gap-4">
            {sessions.map(session => (
              <ClientFutureSessionCard key={session.id} clientId={clientId} session={session} />
            ))}
          </div>
        )
      }
    </div>
  )
}

export default ClientFutureSessions
