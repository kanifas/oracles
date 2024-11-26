"use client"
import { FC } from 'react'
import Link from 'next/link'
import Image, { StaticImageData } from 'next/image'
import { Button, Rating, IsOnline } from '@/shared/ui'

interface IProps {
  id: string
  avatar: StaticImageData
  name: string
  sign: string
  isOnline: boolean
  achievements: string
}

const ExpertTeaser: FC<IProps> = ({
  id,
  name,
  avatar,
  sign,
  isOnline,
  achievements,
}) => {
  return (
    <Link
      href={`/experts/${id}`}
      className="
        bg-peach
        p-4
        rounded-[10px]
        grid
        gap-3
        grid-cols-[minmax(100px,182px)_60%]
        grid-rows-[minmax(100px,auto)_1fr_auto]
      "
    >
      <Image
        src={avatar}
        alt={name}
        className="rounded-[10px] col-start-1 row-start-1 w-full"
      />

      <div className="
        col-start-2
        row-start-1
        grid
        grid-rows-[auto_1fr_auto]
        content-between
        justify-between
      ">
        <div>
          <Rating value={4.5} />
        </div>
        <div className="content-center">
          <h3 className="text-lg leading-none font-serif">{name}</h3>
          <h4 className="text-sm leading-none text-gray-500">{sign}</h4>
        </div>
        <div>
          <IsOnline off={!isOnline} />
        </div>
      </div>


      <div className="
        text-sm
        text-gray-700
        col-start-1 col-end-3
        row-start-2

        _place-content-end
      ">
        {achievements}

        <div className="mt-4">
          <Button
            secondary
            compact
            onClick={(event) => {
              console.log(event);
              event.stopPropagation()
              event.preventDefault()
            }}
          >Получить консцльтацию сейчас</Button>
        </div>
      </div>
    </Link>
  )
}

export default ExpertTeaser
