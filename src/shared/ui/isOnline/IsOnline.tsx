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
    `,
      off ? 'text-gray-500' : 'text-sienna'
    )}>
      <span className="text-3xl leading-none align-middle mr-1">•</span>
      <span className="align-middle leading-none">сейчас {!off ? 'онлайн' : 'оффлайн'}</span>
    </div>
  )
}

export default IsOnline
