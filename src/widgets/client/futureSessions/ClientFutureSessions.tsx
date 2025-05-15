'use client'

import { FC } from 'react';
import { IClient } from '@/shared/types';
import { Button } from '@/shared/ui';
import VoxImplant, { sdk } from '@/shared/utils/voximplant';

type IProps = Pick<IClient, 'futureSessions'>

const ClientFutureSessions: FC<IProps> = ({ /*futureSessions,*/}) => {
  const startCall = async () => {
    await sdk.init({
      localVideoContainerId: "localvideo",
      remoteVideoContainerId: "remotevideo"
    });

  }

  const joinToConf = () => {

  }

  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Назначенные консультации
      </h2>

      <div className="text-[#858493] text-sm leading-4">
        В данный момент у вас нет забронированных консультаций.
      </div>

      <br /><br />
      <Button inline compact onClick={startCall}>Стартавать конфу</Button>
      <Button inline compact onClick={joinToConf}>Подключиться</Button>
      <br /><br />
      <div className='flex gap-4 justify-between'>
        <div id="localvideo" style={{border:'1px solid', height: 200, width: '45%'}}></div>
        <div id="remotevideo" style={{border:'1px solid', height: 200, width: '45%'}}></div>
      </div>
    </div>
  )
}

export default ClientFutureSessions
