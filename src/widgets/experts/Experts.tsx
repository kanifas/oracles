import clsx from 'clsx'
import { FC } from 'react'
import { ExpertTeaser } from '@/shared/ui'
import ava1 from '@/shared/assets/images/ava1.svg'
import ava2 from '@/shared/assets/images/ava2.svg'
import ava3 from '@/shared/assets/images/ava3.svg'

const data = [
  {
    id: 'd7s78f',
    name: 'Марина Лунная',
    avatar: ava1,
    sign: 'Таролог, рунолог, психолог',
    isOnline: true,
    achievements: 'Имею классическое психологическое образование и в своей работе использую знания Таро, рун, магии, психологии и психотехник из НЛП.',
  },
  {
    id: 'udf7g',
    name: 'Елена Винс',
    avatar: ava2,
    sign: 'Таролог, рунолог, психолог',
    isOnline: false,
    achievements: 'Дипломированный психолог, рунолог, нумеролог, ведущая трансформационной игры “Дерево Жизни”. Люблю работать на стыке науки и эзотерики.',
  },
  {
    id: 'ofd9g8',
    name: 'Святослав',
    avatar: ava3,
    sign: 'Таролог, рунолог, психолог',
    isOnline: true,
    achievements: 'Я не из тех, кто будет кормить вас иллюзиями. Я честно передам вам то, что увижу. Вместе мы найдем пути решения и ответы на вопросы.',
  },
  {
    id: 'g7eh47',
    name: 'Марина Лунная',
    avatar: ava1,
    sign: 'Таролог, рунолог, психолог',
    isOnline: true,
    achievements: 'Имею классическое психологическое образование и в своей работе использую знания Таро, рун, магии, психологии и психотехник из НЛП.',
  },
  {
    id: 'd7g78dh9',
    name: 'Елена Винс',
    avatar: ava2,
    sign: 'Таролог, рунолог, психолог',
    isOnline: false,
    achievements: 'Дипломированный психолог, рунолог, нумеролог, ведущая трансформационной игры “Дерево Жизни”. Люблю работать на стыке науки и эзотерики.',
  },
  {
    id: 'df54h6',
    name: 'Святослав',
    avatar: ava3,
    sign: 'Таролог, рунолог, психолог',
    isOnline: false,
    achievements: 'Я не из тех, кто будет кормить вас иллюзиями. Я честно передам вам то, что увижу. Вместе мы найдем пути решения и ответы на вопросы.',
  }
].sort((a,) => a.isOnline ? -1 : 1)

interface IProps {
  className?: string
  compact?: boolean
}

const Experts: FC<IProps> = ({
  className = '',
  compact = false,
}) => {
  return (
    <div className={clsx(`
      grid
      gap-4
    `,
      className
    )}>
      {data.map(({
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

export default Experts
