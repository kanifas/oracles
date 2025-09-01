'use client'

import clsx from 'clsx'
import { FC} from 'react'
import { ISpeciality } from '@/shared/types'
import { Button, Rating, IsOnline } from '@/shared/ui'
import defaultAvatar from '@/shared/assets/images/account_default_avatar.svg'
import { ExpertService } from '@/shared/services'
import Avatar, {FetchAvatar} from "@/shared/ui/avatar/Avatar";

interface IProps {
  id: number
  name: string
  avatar?: string | null
  speciality: ISpeciality
  description: string
  className?: string
  inlineButton?: boolean
  buttonText?: string
  type?: 'horizontal' | 'vertical'
}

const ExpertTeaser: FC<IProps> = ({
  id,
  name,
  speciality,
  description = '',
  inlineButton = false,
  buttonText = 'Перейти в профиль',
  type = 'horizontal',
  className = '',
}) => {

  return (
    <div
      className={clsx(`
        relative
        bg-[#EBE6F1]
        rounded-[10px]
        flex
        gap-4
        `,
        type === 'vertical' ? 'p-0' : 'p-4',
        className
      )}
    >
      <Avatar
          style={{
            minWidth: 182,
            minHeight: type === 'vertical' ? 250 : 182,
          }}
          className='rounded-[10px] '
          imageSetting={{alt: `expert_${id}`, defaultImg: defaultAvatar}}
          fetchSetting={
            {
              fetch: ExpertService.getAvatar as FetchAvatar,
              id,
              queryParams: {
                queryKey: ['expertsAvatar', id]
              },
            }
          }/>

      <div className={clsx(`
        flex
        flex-col
        gap-3
        `,
        type === 'vertical' ? 'mx-4 mb-4 min-h-[221px] h-[221px]' : ''
      )}>
        <Rating value={4.5} className="absolute right-4 top-4" />
        <div>
          <IsOnline off={true} />
        </div>
        <div className="text-[#1E1D2B]">
          <h3 className="text-lg leading-none font-serif">
            {name}
          </h3>
          <h4 className="text-sm leading-none text-gray-500">
            {speciality?.name || '-'}
          </h4>
        </div>

        <div className="leading-[18px] text-[15px]" >
          {description?.slice(0, 150) + '...'}
        </div>

        <div className="mt-auto">
          <Button
            secondary
            compact
            inline={inlineButton}
            href={`/experts/${id}`}
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ExpertTeaser
