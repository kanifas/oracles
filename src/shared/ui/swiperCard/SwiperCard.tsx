import clsx from 'clsx'
import { FC } from 'react'
import Image, { StaticImageData } from 'next/image'
//import arrowRight from '@/shared/assets/images/arrow-right.svg'

interface IProps {
  background: string
  image: StaticImageData,
  title: string
  subtitle: string
  className?: string
  link?: string,
  titleColor: string
  subtitleColor: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  styleProps: {
    width: string | number,
    minWidth: string | number,
    background: string,
  }
}

export const SwiperCard:FC<IProps> = ({
  image,
  title,
  subtitle,
  className = '',
  // link,
  titleColor,
  subtitleColor,
  styleProps,
}) => {
  console.log(styleProps);

  return (
    <div style={{...styleProps}} className={clsx(`
      p-4
      flex
      flex-col
      rounded-[10px]
      __min-w-[calc(100vw-64px)]
      __swiper1:min-w-[calc((100vw-80px)/2)]
      __swiper2:min-w-[calc((100vw-96px)/3)]
      __swiper3:min-w-0
      __md:w-[241px]
      justify-between
    `,
      className
    )}>
      <div className="flex justify-center" style={{flexGrow: 2}}>
        <Image
          alt={title}
          src={image}
          className="w-full"
        />
      </div>

      <div className="">
        <span
          style={{color: subtitleColor}}
          className="text-sm leading-[17px]"
        >
          {subtitle}
        </span>

        <h2
          style={{color: titleColor}}
          className="text-[28px] swiper1:text-[22px] leading-none font-serif"
        >
            {title}
        </h2>
      </div>
    </div>
  )
}

export default SwiperCard;
