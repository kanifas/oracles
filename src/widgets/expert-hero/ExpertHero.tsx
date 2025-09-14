import { IsOnline, Rating } from '@/shared/ui'
import { FC } from 'react'

type TProps = {
  rate: number
  name: string
  cover: string | null | undefined
  rating: number
  isOnline: boolean
  speciality: string
}

export const ExpertHero: FC<TProps> = ({
  rate,
  name,
  cover,
  rating,
  isOnline,
  speciality,
}) => {
  return (
    <div
      className="overflow-hidden h-80 relative mx-[-16px] md:mx-auto md:rounded-[10px]"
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
              value={5.3}
              className="hidden md:inline-flex"
            />
          )}
          <div className='ml-auto md:ml-0 flex flex-col md:flex-row gap-2'>
            {isOnline && (
              <span className="
                align-middle
                rounded-3xl
                bg-white
                px-[10px] pt-[6px] pb-[8px]
                leading-none
                text-[15px]
                inline-block
                text-brand-black
                font-semibold
              ">
                <IsOnline />
              </span>
            )}
            {rate && (
              <div className='bg-[#6D5390] text-white px-[12px] py-[8px] leading-none self-end rounded-3xl text-[15px]'>
                {rate}{' '}₽/мин
              </div>
            )}
          </div>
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

          <div className="font-semibold text-[#F2E8E0]">
            {/* <Image src={rune1} alt="" /> */}
            {speciality}
          </div>

        </div>
      </div>
    </div>
  )
}

export default ExpertHero
