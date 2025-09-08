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
  console.log(borderColor);
  return (
    <div
      style={{...styleProps}}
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
          className="w-full"
        />
      </div>

      <div className="" style={isMobile ? { alignContent: 'end' } : {}}>
        <span
          style={{color: subtitleColor}}
          className="text-sm leading-[17px]"
        >
          {subtitle}
        </span>

        <Link href={href}>
          <h2
            style={{color: titleColor}}
            className="
              text-[28px] swiper1:text-[22px] leading-none font-serif
              flex items-center justify-between
            "
          >
              {title}
            <Icon type='arrow' color={titleColor}/>
          </h2>
        </Link>
      </div>
    </div>
  )
}

export default SwiperCard;
