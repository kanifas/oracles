'use client'

import { FC } from 'react'
import { IExpert } from '@/shared/types';
// import { voximplantStartCall } from '@/widgets';
import { Button } from '@/shared/ui';

type IProps = Pick<IExpert, 'schedule'>

const ExpertFutureSessions: FC<IProps> = ({ /*futureSessions,*/ }) => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Предыдущие сеансы
      </h2>

      <div className="text-[#858493] text-sm leading-4">
        Здесь вы сможете найти всю историю ваших консультаций и дать собственную оценку работы экспертов.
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

export default ExpertFutureSessions
