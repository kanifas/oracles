import Image from 'next/image';
import React, { FC } from 'react';
import defaultAvatar from '@/shared/assets/images/account_default_avatar.svg';
import { IScheduleRecord } from '@/shared/types';

interface IProps {
  expertId: number
  session: IScheduleRecord
}

const ExpertFutureSessionCard: FC<IProps> = ({
  expertId,
  session,
}) => {
  const startSession = () => {
    if ('voximplantStartCall' in window && typeof window.voximplantStartCall === 'function') {
      console.log({ clientId: session.details!.clientId, expertId });
      window.voximplantStartCall({ clientId: session.details!.clientId, expertId });
    }
  }
  return (
    <div className="bg-[#fff] rounded-[10px] p-4 border border-solid border-[#1E1D2B]">
      <div className='flex justify-between items-center'>
        <div>Сегодня</div>
        <div>ВИДЕО</div>
      </div>

      <div className="flex gap-4">
        <div>
          <Image
            src={defaultAvatar}
            alt=""
            width={40}
            height={40}
          />
        </div>

        <div>
          <div className='font-serif text-lg leading-none'>{session.details!.clientName}</div>
          <div className='font-normal text-sm text-[#858493] leading-none'>28 лет</div>
        </div>
      </div>

      <div className='text-sm leading-none text-[#1E1D2B] mt-3'>
        Хочу узнать, как пройдет мой сегодняшний день.
      </div>

      <div className='flex gap-4 justify-between items-center mt-4'>
        <div
          className="bg-[#1E1D2B] text-[#fff] font-semibold px-8 py-2 rounded-[20px]"
        >
          Отменить
        </div>
        <div
          className='bg-[#6D5390] text-[#fff] font-semibold px-8 py-2 rounded-[20px] cursor-pointer'
          onClick={startSession}
        >
          Начать
        </div>
      </div>

      <div className='mt-4 text-[#858493] text-xs'>
        Вы сможете перейти в сеанс за 10 минут до начала
      </div>
    </div>
  )
}

export default ExpertFutureSessionCard