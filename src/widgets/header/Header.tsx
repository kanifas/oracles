'use client'
import clsx from 'clsx'
import { useRouter } from 'next/navigation'
import { useCookies } from 'react-cookie'
import { FC, useState, useEffect } from 'react'
import Image from "next/image"
import Link from 'next/link'
import logo from '@/shared/assets/images/logo.svg'
import defaultAvatar from '@/shared/assets/images/anonym-avatar.svg'
import { usePathname } from 'next/navigation'

import { Modal, Auth, Button } from '@/shared/ui'

import { /*API,*/ ROLE, ROUTS } from '@/shared/const'

const Header: FC = () => {
  const pathname = usePathname()
  const router = useRouter()
  const [cookies, /*setCookie, removeCookie*/] = useCookies(['role'])
  const [role, setRole] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [avatar, /*setAvatar*/] = useState(defaultAvatar)

  useEffect(() => {
    if (cookies.role === ROLE.CLIENT) {
      const fetchClient = async () => {
        // try {
        //   const res = await fetch(API.GET_CLIENT_AVATAR, {credentials: 'include'})
        //   console.log('=================== Client avatar ======================');  
        //   console.log(res);
        //   const blob = await res.blob()
        //   const imageUrl = window.URL.createObjectURL(blob);
        //   //setAvatar(imageUrl)
        // } catch(err) {
        //   console.log('=================== Error client avatar ======================');
        //   console.log(err);
        // }
      }
      fetchClient()
    }
    
    if (cookies.role === ROLE.EXPERT) {
      // const fetchExpert = async () => {
      //   try {
      //     const res = await fetch(API.GET_EXPERT_AVATAR)
      //     const data = await res.json()
      //     console.log('=================== Expert Data ======================');        
      //     console.log(res)
      //   } catch(err) {
      //     console.log('=================== Error expert data ======================');        
      //     console.log(err);
      //   }
      // }
      // fetchExpert()
    }

    setRole(cookies.role)
  }, [cookies])

  return (
    <>
      <header className="
        row-start-1
        max-w-5xl
        mx-auto
        w-full
        px-4 md:px-0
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
          <Link  href="/experts" className={clsx(pathname === "/experts" ? 'text-brand-black' : 'text-[#858493]')}>
            Каталог экспертов
          </Link>

          <Link href="/services"  className={clsx(pathname === "/services" ? 'text-brand-black' : 'text-[#858493]')}>
            Услуги экспертов
          </Link>

          <Link href="/etic"  className={clsx(pathname === "/etic" ? 'text-brand-black' : 'text-[#858493]')}>
            Этика
          </Link>

          <Link href="/lib"  className={clsx(pathname === "/lib" ? 'text-brand-black' : 'text-[#858493]')}>
            Знания
          </Link>
        </nav>

        <div className="flex gap-4">
          {role !== ROLE.CLIENT && role !== ROLE.EXPERT && (
            <Button
              compact
              inline
              secondary
              onClick={() => setIsModalOpen(true)}
            >
              Личный кабинет
            </Button>
          )}

          {(role === ROLE.CLIENT || role === ROLE.EXPERT) && (
            <>
              <Button
                compact
                inline
                secondary
                onClick={() => router.push(ROUTS.PROFILE)}
              >
                Профиль
              </Button>
              <Image
                className="cursor-pointer rounded-[32px]"
                src={avatar}
                width={32}
                height={32}
                alt="Avatar"
                priority
                onClick={() => router.push(ROUTS.PROFILE)}
              />
            </>
          )}
        </div>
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
