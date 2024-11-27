import { FC } from 'react'
import Image from "next/image";
import Link from 'next/link'
import logo from '@/shared/assets/images/logo.svg'
import defaultAvatar from '@/shared/assets/images/anonym-avatar.svg'

const Header: FC = () => {
  return (
    <header className="
      row-start-1
      max-w-5xl
      mx-auto
      w-full
      px-4 py-5
      flex
      items-center
      justify-between
    ">
      <Link href="/">
        <Image
          src={logo}
          alt="Oracles"
          priority
        />
      </Link>

      <div className="
        text-gray-600
        font-serif
        text-[15px]
        gap-9
        hidden
        md:flex
      ">
        <Link href="/experts">
          Каталог экспертов
        </Link>

        <Link href="/experts">
          Услуги экспертов
        </Link>

        <Link href="/experts">
          Этика
        </Link>

        <Link href="/experts">
          Знания
        </Link>
      </div>

      <Image
        src={defaultAvatar}
        alt="Avatar"
        priority
      />
    </header>
  )
}

export default Header
