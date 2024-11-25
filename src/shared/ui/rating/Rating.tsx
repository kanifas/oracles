import { FC } from 'react'
import Image from 'next/image'
import star from '@/shared/assets/images/star.svg'

interface IProps {
  value: string | number
}

const Rating: FC<IProps> = ({
  value
}) => {
  return (
    <div className="
      align-middle
      rounded-xl
      bg-[#b59f7f]
      px-2 py-1
      leading-none
      text-sm
      inline-flex
      items-center
      gap-1
    ">
      {value}
      <Image
        className="inline-block align-middle"
        width={14}
        height={14}
        src={star}
        alt=""
      />
    </div>
  )
}

export default Rating
