'use client'

import clsx from 'clsx'
import { FC, useCallback } from 'react'
import Image from 'next/image'
import { ISpecialty } from '@/shared/types'
import { /*Button,*/ Rating, IsOnline } from '@/shared/ui'
import defaultAvatar from '@/shared/assets/images/account_default_avatar.svg'
import { useQuery } from '@tanstack/react-query'
import { ExpertService } from '@/shared/services'

interface IProps {
  id: string
  name: string
  avatar?: string | null
  specialty: ISpecialty
  description: string
  className?: string
  inlineButton?: boolean
  buttonText?: string
  type?: 'horizontal' | 'vertical'
}

const ExpertTeaser: FC<IProps> = ({
  id,
  name,
  specialty,
  // description = '',
  className = '',
  // inlineButton = false,
  // buttonText = 'Перейти в профиль',
  type = 'horizontal'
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

  const {
      data: avatar,
      // isLoading: isClientDataLoading,
      // isError: isClientDataError,
      // isSuccess: isClientDataSuccess
    } = useQuery({
      queryKey: ['expertAvatar', id],
      queryFn: fetchAvatar
    })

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
      <div
        style={{
          position: 'relative',
          minWidth: 182,
          minHeight: type === 'vertical' ? 250 : 182
        }}
      >
        <Image
          src={avatar || defaultAvatar}
          alt={name}
          layout='fill'
          className="rounded-[10px] object-cover"
        />
      </div>

      <div className={clsx(`
        flex
        flex-col
        gap-3
        `,
        type === 'vertical' ? 'mx-4 mb-4' : ''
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
            {specialty?.name || '-'}
          </h4>
        </div>
        
        <div className="leading-5">
          Дипломированный психолог, ведущая трансформационной игры “Дерево Жизни”. Люблю работать на стыке науки и эзотерики.
          {/* {description?.slice(0, 50)} */}
        </div>
        
        <div className="mt-auto">
          {/* <Button
            secondary
            compact
            inline={inlineButton}
            href={`/experts/${id}`}
          >
            {buttonText}
          </Button> */}
        </div>
      </div>
    </div>
  )
}

export default ExpertTeaser
