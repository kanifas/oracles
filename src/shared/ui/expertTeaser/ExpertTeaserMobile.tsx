'use client'

import clsx from 'clsx'
import { FC, useCallback } from 'react'
import Image from 'next/image'
import { ISpeciality } from '@/shared/types'
import { Button, Rating, IsOnline } from '@/shared/ui'
import defaultAvatar from '@/shared/assets/images/account_default_avatar.svg'
import { useQuery } from '@tanstack/react-query'
import { ExpertService } from '@/shared/services'

interface IProps {
  id: string
  name: string
  avatar?: string | null
  speciality: ISpeciality
  description: string
  className?: string
  inlineButton?: boolean
  buttonText?: string
}

const ExpertTeaserMobile: FC<IProps> = ({
  id,
  name,
  speciality,
  description = '',
  buttonText = 'Перейти в профиль',
  className = '',
}) => {

  const fetchAvatar = useCallback(async () => {
    try {
      const { data, status, statusText } = await ExpertService.getAvatar(id)
      if (status === 200) {
        const url = URL.createObjectURL(data)
        return url;
      }
      throw new Error(`${status}: ${statusText}`)
    } catch (err) {
      return Promise.reject(err)
    }
  }, [id])

  const { data: avatar } = useQuery({
    queryKey: ['expertAvatar', id],
    queryFn: fetchAvatar,
  })

  return (
    <div className="bg-[#EBE6F1] flex flex-col p-4 gap-4 rounded-[10px]">
      <div className={clsx(`flex gap-4`, className)}>
        <div style={{ position: 'relative', width: 100, height: 100 }}>
          <Image
            src={avatar || defaultAvatar}
            alt={name}
            layout='fill'
            className="rounded-[10px] object-cover"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <Rating value={4.5} />
          </div>

          <div className="text-[#1E1D2B]">
            <h3 className="text-lg leading-none font-serif">
              {name}
            </h3>
            <h4 className="text-sm leading-none text-gray-500">
              {speciality?.name || '-'}
            </h4>
          </div>

          <div>
            <IsOnline off={true} />
          </div>
        </div>
      </div>

      <div className="leading-5">
        Дипломированный психолог, ведущая трансформационной игры “Дерево Жизни”. Люблю работать на стыке науки и эзотерики.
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
