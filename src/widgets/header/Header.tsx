'use client'

import clsx from 'clsx'
// import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation'
import { useCookies } from 'react-cookie'
import { usePathname } from 'next/navigation'
import { FC, useState, /*useEffect*/ } from 'react'
import Image from "next/image"
import Link from 'next/link'
import logo from '@/shared/assets/images/logo.svg'
import defaultAvatar from '@/shared/assets/images/anonym-avatar.svg'

import { /* Modal, Auth,*/ Button } from '@/shared/ui'

import { /*API,*/ ROLE, ROUTS } from '@/shared/constants'

// const VoximplantWidget = dynamic(() =>
//   import('@/widgets/voximplant/VoximplantWidget'),
//   { ssr: false }
// )
//import VoximplantWidget from '@/widgets/voximplant/VoximplantWidget'

const Header: FC = () => {
  const pathname = usePathname()
  const router = useRouter()
  const [cookies, /*setCookie, removeCookie*/] = useCookies(['role'])
  // const [isModalOpen, setIsModalOpen] = useState(false)
  const [avatar, /*setAvatar*/] = useState(defaultAvatar)


  const isAuthorized = cookies.role === ROLE.CLIENT || cookies.role === ROLE.EXPERT

  return (
    <>
      <header className="
        flex
        items-center
        justify-between
      ">
        <Link href="/">
          <Image
            src={logo}
            height={40}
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

          {/* <Link href="/services"  className={clsx(pathname === "/services" ? 'text-brand-black' : 'text-[#858493]')}>
            Услуги экспертов
          </Link>

          <Link href="/etic"  className={clsx(pathname === "/etic" ? 'text-brand-black' : 'text-[#858493]')}>
            Этика
          </Link> */}

          <Link href="/lib"  className={clsx(pathname === "/lib" ? 'text-brand-black' : 'text-[#858493]')}>
            Знания
          </Link>
        </nav>

        <div className="flex gap-4">
          {!isAuthorized && (
            <Button
              compact
              inline
              secondary
              // onClick={() => setIsModalOpen(true)}
              href='/login'
            >
              Личный кабинет
            </Button>
          )}

          {isAuthorized && (
            <>
              {/* <VoximplantWidget /> */}
              <Button
                compact
                inline
                secondary
                href={ROUTS.PROFILE}
                className="hidden md:inline-block"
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

      {/* <Modal
        title="Вход или регистрация"
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <Auth onComplete={() => setIsModalOpen(false)} />
      </Modal> */}
    </>
  )
}

export default Header
