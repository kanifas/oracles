import { FC, ReactNode, Children } from "react"
import clsx from 'clsx'

// interface IChip {
//   href: string
//   text: string
// }

interface IProps {
  children: ReactNode
  color?: string
  textColor?: string
}

// function isChip(x: any): x is IChip {
//   return 'href' in x;
// }

const Chips:FC<IProps> = ({
  children,
  color,
  textColor,
}) => {
  return (
    <div className={clsx(
      "flex flex-wrap gap-4",
      textColor && `text-[${textColor}]`,
    )}>
      {Children.map(children, child => (
        <span
          style={{
            background: color ? color : '#b59f7f',
          }}
          className={clsx(`
            cursor-pointer
            align-middle
            rounded-[50px]
            px-3 pt-[8px] pb-[9px]
            leading-none
            text-[15px]
            inline-block
            font-semibold
            text-nowrap
          `,
          textColor ? `text-[${textColor}]` : 'text-brand-black',
          )}
        >{child}</span>
      ))}
    </div>
  )
}

export default Chips
