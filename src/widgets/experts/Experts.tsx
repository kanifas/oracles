import clsx from 'clsx'
import { FC, memo } from 'react'
import { ExpertTeaser } from '@/shared/ui'
//import { ITag } from '@/shared/types'

import {data} from './data'
data.sort((a,) => a.isOnline ? -1 : 1)

interface IProps {
  className?: string
  compact?: boolean
  tags?: string[]
}

const Experts: FC<IProps> = ({
  className = '',
  compact = false,
  tags = [],
}) => {
  return (
    <div className={clsx(`
      grid
      gap-4
    `,
      className
    )}>
      {data.filter((item) => {
          return tags.every(tag => item.tags.includes(tag))
      }).map(({
        id,
        name,
        avatar,
        sign,
        isOnline,
        achievements,
      }) => {
        return (
          <ExpertTeaser
            key={id}
            id={id}
            name={name}
            avatar={avatar}
            sign={sign}
            isOnline={isOnline}
            achievements={achievements}
            compact={compact}
          />
        )
      })}
    </div>
  )
}

export default memo(Experts)
