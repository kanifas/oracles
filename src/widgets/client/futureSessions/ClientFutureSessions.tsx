'use client'

import { FC } from 'react';
import { IClient } from '@/shared/types';
import { Button } from '@/shared/ui';

type IProps = Pick<IClient, 'sessions'>

const ClientFutureSessions: FC<IProps> = ({ /*futureSessions,*/}) => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Назначенные консультации
      </h2>

      <div className="text-[#858493] text-sm leading-4">
        В данный момент у вас нет забронированных консультаций.
      </div>

      <br /><br />
      <Button inline compact onClick={
        //() => voximplantStartCall({ clientId: 1388, expertId:1657 })
        () => {
          if ('voximplantStartCall' in window && typeof window.voximplantStartCall === 'function') {
            window.voximplantStartCall({ clientId: 1388, expertId:1657 });
          }
        }
      }>Начать</Button>
    </div>
  )
}

export default ClientFutureSessions
