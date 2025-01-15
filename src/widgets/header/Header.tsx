'use client'

import clsx from 'clsx'
import useSWR from 'swr'
import axios from 'axios'
import { FC, useState } from 'react'
import Image from "next/image"
import Link from 'next/link'
import logo from '@/shared/assets/images/logo.svg'
import defaultAvatar from '@/shared/assets/images/anonym-avatar.svg'
import { usePathname } from 'next/navigation'

import { Modal, Auth } from '@/shared/ui'

import CONSTANTS from '@/shared/const'

const getAvatar = async () => {  
  const result = await axios.get(CONSTANTS.API.GET_CLIENT_AVATAR,  {
    // headers: { withCredentials: true },
    withCredentials: true,
  })
  const result2 = await axios.get(CONSTANTS.API.GET_CLIENT,  {
    // headers: { withCredentials: true },
    withCredentials: true,
  })
  console.log(result);  
  console.log(result2);
  
}
getAvatar()


const getUser = async () => {
  const result2 = await axios.get(CONSTANTS.API.GET_CLIENT,  {
    withCredentials: true,
  })
  console.log(result2);
}
getUser()



const Header: FC = () => {
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false)

  const { data /*, error, isLoading, isValidating*/ } = useSWR('/mock/client.json', async () => {
    return axios.get('/mock/client.json')
  })

  const user = data?.data

  return (
    <>
      <header className="
        row-start-1
        max-w-5xl
        mx-auto
        w-full
        py-5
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
          className="cursor-pointer rounded-[32px]"
          src={user ? user.avatar : defaultAvatar}
          width={32}
          height={32}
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
        <Auth onComplete={() => setIsModalOpen(false)} />
      </Modal>
    </>
  )
}

export default Header
