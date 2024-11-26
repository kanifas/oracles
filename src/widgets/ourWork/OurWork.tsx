import { FC } from 'react'
import { Button } from '@/shared/ui'

interface IProps {
  className?: string
}

const OurWork: FC<IProps> = ({ className = '' }) => {
  return (
    <div className={className}>
      <h2 className="text-xl md:text-2xl font-serif mb-4">
        Как мы работаем
      </h2>

      <div className="overflow-hidden overflow-x-auto w-full">
        <div className="
          flex
          gap-4
        ">
          <div className="
            border-2
            border-solid
            border-black
            p-4
            rounded-[10px]
            w-auto
            md:w-[241px]
          ">
            <h3 className="text-lg leading-none font-serif font-bold mb-3">
              Гибко
            </h3>
            <p className="text-gray-500 text-base leading-[18px]">
              Сеансы любой длительности от 30 минут
            </p>
          </div>

          <div className="
            border-2
            border-solid
            border-black
            p-4
            rounded-[10px]
            w-auto
            md:w-[241px]
          ">
            <h3 className="text-lg leading-none font-serif font-bold mb-3">
              Конфиденциально
            </h3>
            <p className="text-gray-500 text-base leading-[18px]">
              Сеанс возможен без отображения имени и с выключенной камерой вашего устройства
            </p>
          </div>

          <div className="
            border-2
            border-solid
            border-black
            p-4
            rounded-[10px]
            w-auto
            md:w-[241px]
          ">
            <h3 className="text-lg leading-none font-serif font-bold mb-3">
              Безопасно
            </h3>
            <p className="text-gray-500 text-base leading-[18px]">
              Сеансы не записываются
            </p>
          </div>

          <div className="
            border-2
            border-solid
            border-black
            p-4
            rounded-[10px]
            w-auto
            md:w-[241px]
          ">
            <h3 className="text-lg leading-none font-serif font-bold mb-3">
              Универсально
            </h3>
            <p className="text-gray-500 text-base leading-[18px]">
              Видео-, аудио- и чат-варианты консультаций
            </p>
          </div>
        </div>
      </div>


      <Button className="max-w-80 mx-auto mt-6">
        Получить консультацию
      </Button>
    </div>
  )
}

export default OurWork
