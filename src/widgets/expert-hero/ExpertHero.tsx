import Image from 'next/image'
import img from '@/shared/assets/images/sample-expert-hero.jpg'
import rune1 from '@/shared/assets/images/rune-taro.svg'
import rune2 from '@/shared/assets/images/rune-rune.svg'
import rune3 from '@/shared/assets/images/rune-psyho.svg'
import { Button, Rating } from '@/shared/ui'

export const ExpertHero = () => {
  return (
    <div className="rounded-[10px] overflow-hidden h-80 relative">
      <Image
        src={img}
        alt=""
        layout='fill'
        objectFit='cover'
        className="z-0"
      />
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
          <Rating
            value={4.5}
            className="px-3 pt-[5px] pb-[6px] hidden md:inline-flex"
          />
          <span className="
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
            Сейчас онлайн
          </span>
        </div>

        <div>
          <h1 className="
            text-brand-white
            text-2xl
            font-serif
            md:mb-5
            md:leading-none
          ">
            Мария Лунная
          </h1>
          <div className="hidden md:flex gap-5 text-[#f2e8e0]">
            <div>
              <div className="w-12 h-12 bg-[#f2e8e0] rounded-[50px] flex justify-center items-center">
                <Image src={rune1} alt="" />
              </div>
              <span className="">
                Астролог
              </span>
            </div>
            <div>
              <div className="w-12 h-12 bg-[#f2e8e0] rounded-[50px] flex justify-center items-center">
                <Image src={rune2} alt="" />
              </div>
              <span className="">
                рунолог
              </span>
            </div>
            <div>
              <div className="w-12 h-12 bg-[#f2e8e0] rounded-[50px] flex justify-center items-center">
                <Image src={rune3} alt="" />
              </div>
              психолог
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
