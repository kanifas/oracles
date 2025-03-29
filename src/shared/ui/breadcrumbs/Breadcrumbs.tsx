'use server'
import Link from 'next/link'
import { headers } from 'next/headers'
import Image from 'next/image'
import arrow from '@/shared/assets/images/breadcumbs-arrow.svg'
import { FC } from 'react'

type TProps = {
  speciality: string | string[] | undefined
  category: string | string[] | undefined
  tag: string | string[] | undefined
}

const Breadcrumbs: FC<TProps> = async ({ /*speciality, category, tag*/ }) => {  
  const headerList = await headers()
  const pathname = headerList.get("x-current-path") || ''
  let crumbs: Array<{ name: string, href: string }>

  switch (true) {
    case /\/experts$/.test(pathname):
      crumbs = [{name: 'Главная', href: '/'}]
      break
    case /\/experts\/[\w\d]+$/.test(pathname):
      crumbs = [
        {name: 'Главная', href: '/'},
        {name: 'Каталог экспертов', href: '/experts'}
      ]
      break
    default:
      crumbs = []
  }

  return (
    <div className="flex gap-3 text-[15px] text-[#858493] mb-6">
      {crumbs.map(({ name, href }) => (
        <Link key={name} href={href} className="cursor-pointer flex gap-[6px] items-center">
          <Image src={arrow} alt="" />
          {' '}
          {name}
        </Link>
      ))}
    </div>
  )
}

export default Breadcrumbs
