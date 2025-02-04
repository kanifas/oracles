import clsx from 'clsx'
import { FC } from 'react'

interface IProps {
  off?: boolean
}

const IsOnline:FC<IProps> = ({
  off
}) => {
  return (
    <div className={clsx(`
      text-sm
      leading-none
      font-semibold
    `,
      off ? 'text-gray-500' : 'text-brand-green'
    )}>
      <div className={clsx(`
        inline-block
        h-2
        w-2
        align-middle
        mr-2
        rounded-xl
      `,
        off ? 'bg-gray-500' : 'bg-brand-green',
        !off && 'animate-ping-slow'
      )}/>
      <span className="align-middle leading-none">
        сейчас {!off ? 'онлайн' : 'оффлайн'}
      </span>
    </div>
  )
}

export default IsOnline
