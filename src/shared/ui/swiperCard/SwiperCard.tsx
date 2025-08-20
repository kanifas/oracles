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
  styleProps,
  isMobile,
}) => {
  return (
    <div style={{...styleProps}} className={clsx(`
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
              {/*<svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">*/}
              {/*  <path style={{fill: titleColor}} d="M20.2377 8.32918C20.6282 7.93865 20.6282 7.30549 20.2377 6.91496L13.8737 0.551003C13.4832 0.160478 12.85 0.160478 12.4595 0.551003C12.069 0.941527 12.069 1.57469 12.4595 1.96522L18.1163 7.62207L12.4595 13.2789C12.069 13.6694 12.069 14.3026 12.4595 14.6931C12.85 15.0837 13.4832 15.0837 13.8737 14.6931L20.2377 8.32918ZM0.804199 8.62207H19.5306V6.62207H0.804199V8.62207Z" fill="black"/>*/}
              {/*</svg>*/}
              {/* <Image className="light-svg" src={Arrow} alt="" /> */}
          </h2>
        </Link>
      </div>
    </div>
  )
}

export default SwiperCard;
