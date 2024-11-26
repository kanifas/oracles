import { FC } from 'react'
import Link from 'next/link'
import { ExpertTeaser, Button } from '@/shared/ui'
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
]

interface IProps {
  className?: string
}

const Experts: FC<IProps> = ({
  className = '',
}) => {
  return (
    <div className={className}>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-serif">Эксперты онлайн</h2>
        <Link href="/experts" className="
          hover:underline
          text-sienna
          cursor-pointer
          md:hidden
        ">
          Смотреть всех
        </Link>
      </div>

      <div className="
        grid
        gap-4
        grid-cols-1
        col2:grid-cols-[repeat(2,minmax(300px,1fr))]
        col3:grid-cols-[repeat(3,minmax(300px,1fr))]
      ">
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
            />
          )
        })}
      </div>

      <Button href="/experts" className="max-w-80 mx-auto mt-6 hidden md:block">
        Смотреть всех
      </Button>
    </div>
  )
}

export default Experts
