"use client"
import clsx from 'clsx'
import { FC } from 'react'
import Image from "next/image";
import Link from 'next/link'
import logo from '@/shared/assets/images/logo.svg'
import defaultAvatar from '@/shared/assets/images/anonym-avatar.svg'
import { useRouter, usePathname } from 'next/navigation'

const Header: FC = () => {
  const pathname = usePathname();
  console.log('RRR:', pathname)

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
        <Link  href="/experts" className={clsx(pathname == "/experts" && 'text-brand-black')}>
          Каталог экспертов
        </Link>

        <Link href="/services"  className={clsx(pathname == "/services" && 'text-brand-black')}>
          Услуги экспертов
        </Link>

        <Link href="/etic"  className={clsx(pathname == "/etic" && 'text-brand-black')}>
          Этика
        </Link>

        <Link href="/lib"  className={clsx(pathname == "/lib" && 'text-brand-black')}>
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
