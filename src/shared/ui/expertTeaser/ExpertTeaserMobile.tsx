'use client'

import clsx from 'clsx'
import { FC } from 'react'
import { IExpert } from '@/shared/types'
import { Button, Rating, IsOnline } from '@/shared/ui'
import defaultAvatar from '@/shared/assets/images/account_default_avatar.svg'
import { ExpertService } from '@/shared/services'
import Avatar, {FetchAvatar} from "@/shared/ui/avatar/Avatar";

interface IProps {
  expert: IExpert
  avatar?: string | null
  className?: string
  inlineButton?: boolean
  buttonText?: string
  isOnline?: boolean
}

const ExpertTeaserMobile: FC<IProps> = ({
  expert: {
    id,
    name,
    rate,
    rating,
    speciality,
    description = '',
  },
  isOnline = false,
  buttonText = 'Перейти в профиль',
  className = '',
}) => {

  return (
    <div className="bg-[#EBE6F1] flex flex-col p-4 gap-4 rounded-[10px]">
      <div className={clsx(`flex gap-4`, className)}>
        <Avatar
            style={{ position: 'relative', width: 100, height: 100 }}
            className='rounded-[10px] '
            imageSetting={{alt: `expert_${id}`, defaultImg: defaultAvatar}}
            fetchSetting={
              {
                fetch: ExpertService.getAvatarById as FetchAvatar,
                id,
                queryParams: {
                  queryKey: ['expertsAvatar', id]
                },
              }
            }/>

        <div className="flex flex-col justify-between">
          <div className='flex gap-2'>
            {!!rating && (<Rating value={rating} />)}
            {rate && (
              <div className='text-[#6D5390] px-[12px] py-[8px] leading-none rounded-3xl text-[14px] border border-solid border-[#6D5390]'>
                {rate}{' '}₽/мин
              </div>
            )}
          </div>

          <div className="text-[#1E1D2B]">
            <h3 className="text-lg leading-none font-serif">
              {name}
            </h3>
            <h4 className="text-sm leading-none text-gray-500">
              {speciality?.name || '-'}
            </h4>
          </div>

          {isOnline && (
            <div><IsOnline /></div>
          )}
        </div>
      </div>

      <div className="leading-[18px] text-[15px]" >
        {description?.slice(0, 150) + '...'}
      </div>

      <div className="mt-auto">
        <Button
          secondary
          compact
          href={`/experts/${id}`}
        >
          {buttonText}
        </Button>
      </div>
    </div>
  )
}

export default ExpertTeaserMobile
