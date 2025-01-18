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

import { API, ROLE, ROUTS } from '@/shared/const'

const Header: FC = () => {
  const pathname = usePathname()
  const router = useRouter()
  const [cookies, setCookie, removeCookie] = useCookies(['role'])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [avatar, setAvatar] = useState(defaultAvatar)

  useEffect(() => {
    if (cookies.role === ROLE.CLIENT) {
      const fetchClient = async () => {
        //setAvatar(API.GET_CLIENT_AVATAR)
        //setAvatar('http://84.201.168.142:8080/api/clients/avatar')
        
        try {
          //const res = await fetch(API.GET_CLIENT_AVATAR, {credentials: 'include'})
          const res = await fetch(API.GET_CLIENT_AVATAR)
          console.log('=================== Client avatar ======================');  
          console.log(res);
          const blob = await res.blob()
          const imageUrl = URL.createObjectURL(blob);
          //setAvatar(imageUrl)
        } catch(err) {
          console.log('=================== Error client avatar ======================');
          console.log(err);
        }
      }
      fetchClient()
    }
    
    if (cookies.role === ROLE.EXPERT) {
      const fetchExpert = async () => {
        try {
          const res = await fetch(API.GET_EXPERT_AVATAR)
          const data = await res.json()
          console.log('=================== Expert Data ======================');        
          console.log(res)
        } catch(err) {
          console.log('=================== Error expert data ======================');        
          console.log(err);
        }
      }
      fetchExpert()
    }    
  }, [cookies])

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

        <div className="flex gap-4">
          {cookies.role !== ROLE.CLIENT && cookies.role !== ROLE.EXPERT && (
            <Button
              compact
              inline
              onClick={() => setIsModalOpen(true)}
            >
              Личный кабинет
            </Button>
          )}

          {(cookies.role === ROLE.CLIENT || cookies.role === ROLE.EXPERT) && (
            <>
              <Button
                compact
                inline
                onClick={() => router.push(ROUTS.ACCOUNT)}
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
                onClick={() => router.push(ROUTS.ACCOUNT)}
              />
              <img src="http://local.testoracles.ru/api/clients/avatar" width={30} height={30} />
              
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
