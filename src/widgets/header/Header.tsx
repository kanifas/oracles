import { FC } from 'react'
import Image from "next/image";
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
      <Image
        src={logo}
        alt="Oracles"
        priority
      />

      <Image
        src={defaultAvatar}
        alt="Avatar"
        priority
      />
    </header>
  )
}

export default Header
