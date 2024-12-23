import { FC } from 'react'
import {
  Chips,
  Button,
} from '@/shared/ui'

const UserAside: FC = () => {
  return (
    <aside>
      <h1 className="
          text-[28px]
          leading-none
          font-serif
          mb-8
        ">
        Лили Иванова
      </h1>

      <nav className="text-brand-white flex flex-col gap-5">
        <Chips color="#eeecea">
          <div>Баланс</div>
        </Chips>
        <Chips color="#eeecea">
          <div>Консультация</div>
        </Chips>
        <Chips color="#1e1d2b">
          <div className="text-brand-white">Профиль</div>
        </Chips>
      </nav>

      <br /><br /><br />
      <Button compact inline secondary>Выйти</Button>
    </aside>
  )
}

export default UserAside
