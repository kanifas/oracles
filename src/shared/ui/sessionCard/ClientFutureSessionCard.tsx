import Link from 'next/link'
import Image from 'next/image';
import React, { FC } from 'react';
import defaultAvatar from '@/shared/assets/images/account_default_avatar.svg';
import Rating from '../rating/Rating';
import { IClient } from '@/shared/types';

interface IProps {
  session: IClient['sessions'][0]
}

const ClientFutureSessionCard: FC<IProps> = ({
  session,
}) => {
  const {
    id,
    // start,
    // end,
    // status,
    // duration,
    details: {
      // expertId,
      expertName,
      // expertRating,
      // expertMessage,
      expertSpeciality,
    }
  } = session;

  return (
    <div className="bg-[#ebe6f1] rounded-[10px] p-4">
      <div className="flex gap-4">
        <div>
          <Image
            src={defaultAvatar}
            alt=""
            width={100}
            height={100}
          />
        </div>

        <div className='flex flex-col justify-between'>
          <div className='font-normal text-sm text-[#6D5390]'>Сегодня</div>
          <div>
            <div className='font-serif text-lg leading-none'>{expertName}</div>
            <div className='font-normal text-sm text-[#858493] leading-none'>{expertSpeciality}</div>
          </div>
          <div>
            <Rating value={4.5} />
          </div>
        </div>
      </div>

      <div className='flex gap-4 justify-between items-center mt-4'>
        <div className="bg-[#1E1D2B] text-[#fff] font-semibold px-8 py-2 rounded-[20px]">
          Отменить
        </div>
        <div className='bg-[#6D5390] text-[#fff] font-semibold px-8 py-2 rounded-[20px] cursor-pointer'>
          <Link href={`/session/${id}`}>
            Начать
          </Link>
        </div>
      </div>

      <div className='mt-4 text-[#858493] text-xs'>
        Вы сможете перейти в сеанс за 10 минут до начала
      </div>
    </div>
  )
}

export default ClientFutureSessionCard