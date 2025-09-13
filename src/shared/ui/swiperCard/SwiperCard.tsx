import clsx from 'clsx'
import { FC } from 'react'
import Image, { StaticImageData } from 'next/image'
import Link from "next/link";
import {Icon} from "@/shared/ui";

interface IProps {
  background: string
  image: StaticImageData,
  title: string
  subtitle: string
  className?: string
  href: string,
  titleColor: string
  subtitleColor: string,
  borderColor: string,
  styleProps: {
    width: string | number,
    minWidth: string | number,
    background: string,
  }
  isMobile: boolean,
}

export const SwiperCard:FC<IProps> = ({
  image,
  title,
  subtitle,
  className = '',
  href,
  titleColor,
  subtitleColor,
  borderColor,
  styleProps,
  isMobile,
}) => {
  return (
    <Link href={href} className="block h-full">
      <div
        style={{...styleProps, aspectRatio: 3/4}}
        className={clsx(`
          p-4
        flex
        flex-col
        rounded-[10px]
        min-h-[400px]
        md:min-w-[240px]
        md:max-w-[240px]
        md:min-h-[324px]
        justify-between
        h-full
        relative       
        `,
          className
      )}>
        <div
          style={{
            zIndex: 100,
            position: 'absolute',
            top: 4,
            left: 4,
            right: 4,
            bottom: 4,
            pointerEvents: 'none',
            border: `1px solid ${borderColor}`,
            borderRadius: 5
          }}
        />
        <div className="flex justify-center" style={{flexGrow: 2}}>
          <Image
            alt={title}
            src={image}
            style={{width: '90%', aspectRatio: '1/1', objectFit: 'contain'}}
          />
        </div>

        <div className="mt-auto">
          <span
            style={{color: subtitleColor}}
            className="text-sm leading-[17px] block"
          >
            {subtitle}
          </span>

          <h2
            style={{color: titleColor}}
            className="
              text-[28px] swiper1:text-[22px] leading-none font-serif
              flex items-center justify-between mt-2
            "
          >
            {title}
            <Icon type='arrow' color={titleColor}/>
          </h2>
        </div>
      </div>
    </Link>
  )
}

export default SwiperCard;