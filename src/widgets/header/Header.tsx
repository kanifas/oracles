'use client'

import clsx from 'clsx'
import { FC, useState } from 'react'
import Image from "next/image";
import Link from 'next/link'
import logo from '@/shared/assets/images/logo.svg'
import defaultAvatar from '@/shared/assets/images/anonym-avatar.svg'
import { usePathname } from 'next/navigation'

import { Modal, Auth } from '@/shared/ui'

const Header: FC = () => {
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false)


  return (
    <>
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

        <nav className="
          text-gray-600
          font-serif
          text-[15px]
          gap-9
          hidden
          md:flex
        ">
          <Link  href="/experts" className={clsx(pathname === "/experts" && 'text-brand-black')}>
            Каталог экспертов
          </Link>

          <Link href="/services"  className={clsx(pathname === "/services" && 'text-brand-black')}>
            Услуги экспертов
          </Link>

          <Link href="/etic"  className={clsx(pathname === "/etic" && 'text-brand-black')}>
            Этика
          </Link>

          <Link href="/lib"  className={clsx(pathname === "/lib" && 'text-brand-black')}>
            Знания
          </Link>
        </nav>

        <Image
          className="cursor-pointer"
          src={defaultAvatar}
          alt="Avatar"
          priority
          onClick={() => setIsModalOpen(true)}
        />
      </header>

      <Modal
        title="Вход или регистрация"
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <Auth />
      </Modal>
    </>
  )
}

export default Header
