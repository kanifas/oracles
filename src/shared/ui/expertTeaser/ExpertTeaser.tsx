'use client'
import clsx from 'clsx'
import { FC } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { ISpecialty } from '@/shared/types'
import { Button, Rating, IsOnline } from '@/shared/ui'
import defaultAvatar from '@/shared/assets/images/account_default_avatar.svg'

interface IProps {
  id: string
  name: string
  photo?: string
  specialty: ISpecialty
  description: string
  compact: boolean
  withButton?: boolean
}

const ExpertTeaser: FC<IProps> = ({
  id,
  name,
  photo = defaultAvatar,
  specialty,
  description = '',
  withButton = true,
  compact,
}) => {
  const pathname = usePathname();

  return (
    <div
      className={clsx(`
        bg-[#EBE6F1]
        p-4
        rounded-[10px]
        grid
        gap-3
        grid-cols-[100px_1fr]
        grid-rows-[1fr_auto]
      `,
      compact && 'md:grid-cols-[182px_1fr] md:gap-y-0'
    )}
    >
      <div className={clsx(`
        col-start-1
        col-end-2
      `,
        compact && 'md:row-start-1 md:row-end-3'
      )}>
        <Image
          src={photo}
          alt={name}
          className="rounded-[10px] w-full"
        />
      </div>

      <div className="
        col-start-2
        grid
        grid-cols-1
        grid-rows-[auto_1fr_auto]
        content-between
        justify-between
        gap-3
      ">
        <div className="
          col-start-1 col-end-2
          row-start-1 row-end-2
        ">
          <Rating value={4.5} />
        </div>

        <div className="content-center place-content-center">
          <h3 className="text-lg leading-none font-serif">
            {name}
          </h3>
          <h4 className="text-sm leading-none text-gray-500">
            {specialty?.name}
          </h4>
        </div>

        <div className={clsx(compact && `
          md:col-start-1
          md:row-start-1
          md:flex
          md:justify-end
        `)}>
          <IsOnline off={true} />
        </div>
      </div>


      <div className={clsx(`
        col-start-1 col-end-3
        row-start-2 row-end-3

        text-[15px]
        leading-[18px]
        text-gray-700

        place-content-end
      `,
        compact && 'md:col-start-2'
      )}>
        {description?.slice(0, 50)}

        {withButton && (
          <div className="mt-3">
            <Button
              secondary
              compact
              inline={pathname !== "/"}
              href={`/experts/${id}`}
            >
              Перейти в профиль
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ExpertTeaser
