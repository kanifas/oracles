import Image from 'next/image'
import rune1 from '@/shared/assets/images/rune-taro.svg'
import { Button, Rating } from '@/shared/ui'
import { ISpeciality } from '@/shared/types'
import { FC } from 'react'

type TProps = {
  name: string | null | undefined
  cover: string | null | undefined
  rating: number | null | undefined
  isOnline: boolean | null | undefined
  speciality: ISpeciality | null | undefined
}

export const ExpertHero: FC<TProps> = ({
  name,
  cover,
  rating,
  // isOnline,
  speciality,
}) => {
  return (
    <div
      className="rounded-[10px] overflow-hidden h-80 relative"
      style={{
        backgroundColor: '#3a2260',
        backgroundImage: `url("${cover}")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right top',
        backgroundSize: '100% 100%',
      }}
    >
      <div style={{
        position: 'absolute',
        zIndex: 1,
        left: 0, top:0, bottom: 0, right: 0,
        boxShadow: 'inset 200px 0 50px rgba(0,0,0,0.5)'
      }}/>
      <div className="
        relative
        z-10
        h-full
        flex
        flex-col
        justify-between
        p-5
      ">
        <div className="flex gap-2 items-center">
          {rating && (
            <Rating
              value={rating}
              className="px-3 pt-[5px] pb-[6px] hidden md:inline-flex"
            />
          )}
          {/* <span className="
            align-middle
            rounded-xl
            bg-white
            px-3 pt-[5px] pb-[6px]
            leading-none
            text-[15px]
            inline-block
            text-brand-black
            font-semibold
            ml-auto md:ml-0
          ">
            {isOnline ? 'Сейчас онлайн' : 'Сейчас офлайн'}
          </span> */}
        </div>

        <div>
          <h1 className="
            text-brand-white
            text-2xl
            font-serif
            md:mb-5
            md:leading-none
          ">
            {name}
          </h1>
          <div className="hidden md:flex gap-5 text-[#f2e8e0]">
            <div>
              <div className="w-12 h-12 bg-[#f2e8e0] rounded-[50px] flex justify-center items-center">
                <Image src={rune1} alt="" />
              </div>
              <span className="">
                {speciality?.name}
              </span>
            </div>
          </div>
        </div>

        <div className="hidden md:block">
          <Button href="/" inline className="px-6 font-bold">
            Получить консультацию
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ExpertHero
