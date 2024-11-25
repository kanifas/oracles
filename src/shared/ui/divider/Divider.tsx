import clsx from 'clsx'
import { FC } from "react"

interface IProps {
  className?: string
}

const Divider: FC<IProps> = ({ className }) => {
  return (
    <div className={clsx(`
      border-x-0
      border-b-0
      border-t
      border-t-gray-300
      md:absolute
      md:left-0
      md:w-full`,

      className
    )} />
  )
}

export default Divider
