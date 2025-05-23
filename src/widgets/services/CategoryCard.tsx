import { FC } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import iconArrow from '@/shared/assets/images/arrow_categ.svg'

interface CategoryCardProps {
  title: string
  href: string
  bgColor: string
  textColor: string
  image?: string
}

const CategoryCard: FC<CategoryCardProps> = ({ 
  title, 
  href, 
  bgColor,
  textColor,
}) => {
  return (
    <Link 
      href={href} 
      className={`p-4 relative flex gap-4 justify-between items-center ${bgColor} rounded-[10px] overflow-hidden`}
    >
      <h2 className={`text-[22px] ${textColor} leading-[24px] font-bold relative z-10`}>
        {title}
      </h2>
      <div className="image-wrapper rounded-full w-[50px] h-[50px] flex items-center justify-center bg-white">
        <Image src={iconArrow} alt="" className="relative z-10" />
      </div>
    </Link>
  )
}

export default CategoryCard
