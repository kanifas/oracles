import { FC } from 'react'
import { Button } from '@/shared/ui'

interface IProps {
  className?: string
}

const data = [
  {
    title: 'Гибко',
    description: 'Сеансы любой длительности от 30 минут',
  },
  {
    title: 'Конфиденциально',
    description: 'Сеанс возможен без отображения имени и с выключенной камерой вашего устройства',
  },
  {
    title: 'Безопасно',
    description: 'Сеансы не записываются',
  },
  {
    title: 'Универсально',
    description: 'Видео-, аудио- и чат-варианты консультаций',
  },
]

const OurWork: FC<IProps> = ({ className = '' }) => {
  return (
    <div className={className}>
      <h2 className="text-2xl md:text-[28px] font-serif mb-4 md:mb-9 md:text-center">
        Как мы работаем
      </h2>

      <div className="overflow-hidden overflow-x-auto w-full">
        <div className="
          flex
          gap-4
        ">
          {data.map(item => (
            <div
              key={item.title}
              className="
                border-2
                border-solid
                border-brand-violet
                p-4
                rounded-[10px]
                w-auto
                md:w-[241px]
              "
            >
              <h3 className="text-[22px] leading-none font-serif font-bold mb-3">
                {item.title}
              </h3>
              <p className="text-gray-500 text-base leading-[20px]">
                {item.description}
              </p>
            </div>
          ))}
          
        </div>
      </div>


      <Button className="md:max-w-80 mx-auto mt-10" href="/profile">
        Получить консультацию
      </Button>
    </div>
  )
}

export default OurWork
