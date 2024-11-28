import { FC } from 'react'
import Image from "next/image";
import { Button } from '@/shared/ui'
import img1 from '@/shared/assets/images/img1.svg'
import img2 from '@/shared/assets/images/img2.svg'
import img3 from '@/shared/assets/images/img3.svg'
import img4 from '@/shared/assets/images/img4.svg'

interface IProps {
  className?: string
}

const Trusts: FC<IProps> = ({ className = '' }) => {
  return (
    <div className={className}>
      <h2 className="text-xl md:text-2xl font-serif mb-4">Нам доверяют потому что:</h2>

      <div
        className="
          grid
          gap-4
          grid-cols-[repeat(2,minmax(156px,1fr))]
          grid-rows-[repeat(3,minmax(156px,1fr))]
          md:grid-cols-4
          md:grid-rows-1
          font-bold text-brand-black
        "
      >
        <div
          className="
            text-lg
            leading-5
            md:text-xl
            md:leading-[22px]

            col-start-1
            row-start-1 row-end-3
            md:row-end-2

            px-4
            py-4
            relative
            overflow-hidden
            rounded-[10px]
            flex
            flex-col
            whitespace-pre-line

            justify-end
          "
          style={{background: '#5c5652'}}
        >
          <h3 className="relative z-10" style={{color: '#FCF9F7'}}>
            {`Эксперты
            проходят проверку компетенций`}
          </h3>
          <Image
            src={img1}
            alt=""
            className="
              w-[80%]
              max-w-[200px] md:max-w-[130px]
              absolute
              pointer-events-none
              z-0
              top-6 md:top-4
              left-1/2 md:left-auto md:right-4
              -translate-x-1/2 md:-translate-x-0
            "
          />
        </div>

        <div
          className="
            text-lg
            leading-5
            md:text-xl
            md:leading-[22px]

            px-4
            py-4
            relative
            overflow-hidden
            rounded-[10px]
            flex
            flex-col
            whitespace-pre-line

            justify-start
          "
          style={{background: '#ead7c7'}}
        >
          <h3 className="relative z-10">
            {`Нет прямых
            переводов
            “на карту”`}
          </h3>
          <Image
            src={img2}
            alt=""
            className="
              rotate-45 md:rotate-[5deg]
              scale-90 md:scale-110
              md:w-2/3
              md:right-2
              absolute
              pointer-events-none
              z-0
              right-4
              -bottom-12
              md:-bottom-2
            "
          />
        </div>

        <div
          className="
            text-lg
            leading-5
            md:text-xl
            md:leading-[22px]
            row-start-2
            col-start-2  col-end-3
            md:row-start-1
            md:col-start-3  md:col-end-4

            px-4
            py-4
            relative
            overflow-hidden
            rounded-[10px]
            flex
            flex-col
            whitespace-pre-line

            justify-end
          "
          style={{background: '#b59f7f'}}
        >
          <h3 className="relative z-10 text-right md:text-left">
            {`Гарантия
            качественной
            консультации`}
          </h3>
          <Image
            src={img3}
            alt=""
            className="
              rotate-90
              scale-75 md:scale-100
              md:w-[53%]
              absolute
              pointer-events-none
              z-0
              -top-4
              left-4
              md:left-1/2
              md:-translate-x-1/2
            "
          />
        </div>

        <div
          className="
            text-base
            leading-[18px]
            md:text-xl
            md:leading-[22px]
            row-start-3
            col-start-1 col-end-3
            md:row-start-1
            md:col-start-4  md:col-end-5
            md:aspect-square

            px-4
            py-4
            relative
            overflow-hidden
            rounded-[10px]
            flex
            flex-col
            whitespace-pre-line

            justify-end
          "
          style={{background: '#f2e8e0'}}
        >
          <h3 className="relative z-10 text-right md:text-left">
            {`Анонимность и
            конфиденциальность`}
          </h3>
          <Image
            src={img4}
            alt=""
            className="
              absolute
              pointer-events-none
              z-0
              top-4
              md:w-[60%]
              md:left-1/2
              md:-translate-x-1/2
            "
          />
        </div>
      </div>

      <Button className="max-w-80 mx-auto mt-6">
        Получить консультацию
      </Button>
    </div>
  )
}

export default Trusts
