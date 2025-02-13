import clsx from 'clsx'
import { FC, CSSProperties } from "react"
import Link from 'next/link'
import Image from "next/image";

interface IProps {
  tag: string
  text: string
  color: string
  image: string
  textPosition?: 'top' | 'bottom'
  imagePosition: [string?, string?, string?, string?]
  textColor?: string,
  className?: string,
  imageWidth?: string
  imageMaxWidth?: string
}

const ServicesCard: FC<IProps> = ({
  tag,
  text,
  color,
  image,
  imagePosition: [top, right, bottom, left],
  textPosition = 'top',
  textColor,
  className = '',
  imageWidth = '',
  imageMaxWidth = '',
}) => {
  const imageStyle: CSSProperties = {
    width: imageWidth,
    pointerEvents: 'none',
    position: 'absolute',
    zIndex: 0,
    top: top !== undefined && top !== 'center' ? top : 'auto',
    right: right !== undefined ? right : 'auto',
    bottom: bottom !== undefined ? bottom : 'auto',
    left: left !== undefined && left !== 'center' ? left : 'auto',
    transform: '',
    maxWidth: imageMaxWidth,
  }

  if (top === 'center' && left !== 'center') {
    imageStyle.top = '50%'
    imageStyle.transform = 'translateY(-50%)'
  }
  if (left === 'center' && top !== 'center') {
    imageStyle.left = '50%'
    imageStyle.transform = 'translateX(-50%)'
  }
  if (left === 'center' && top === 'center') {
    imageStyle.left = '50%'
    imageStyle.top = '50%'
    imageStyle.transform = 'translate(-50%, -50%)'
  }

  return (
    <Link href={`/experts?tags=${tag}`} className={clsx(`
      px-4
      py-4
      relative
      overflow-hidden
      rounded-[10px]
      flex
      flex-col
      whitespace-pre-line
      `,
      textPosition === 'bottom' && 'justify-end',
      className
    )}
    style={{background: color}}
    >
      <h3 className="relative z-10" style={{color: textColor || ''}}>
        {text}
      </h3>
      <Image
        src={image}
        alt={text}
        style={imageStyle}
      />
    </Link>
  )
}

export default ServicesCard
