import { Button } from '@/shared/ui'
import Image from 'next/image'
import sandClockIcon from '@/shared/assets/images/sand-clock.svg'

export const ConsultDescription = () => {
  return (
    <div className="text-sm leading-[17px] font-normal">
      <h2 className="text-lg leading-[22px] mb-5">
        Сколько времени требуется на консультацию?
      </h2>

      <p>Вы сами решаете, сколько говорить с экспертом. В среднем на разбор наиболее популярных вопросом нужно:</p>

      <dl>
        <dt className="mt-4 text-lg text-[#858493] leading-none mb-[6px] flex items-center gap-1">
          <Image src={sandClockIcon} alt="" width={24} height={24} />
          10-15 минут
        </dt>
        <dd>
          <b className="block font-bold mb-2">Простой ответ “да” или “нет”</b>
          Общая диагностика вопроса на 3-4 картах - для понимания, почему возникла ситуация и как из нее выйти.
        </dd>

        <dt className="mt-4 text-lg text-[#858493] leading-none mb-[6px] flex items-center gap-1">
          <Image src={sandClockIcon} alt="" width={24} height={24} />
          30-40 минут
        </dt>
        <dd>
          <b className="block font-bold mb-2">Развернутый ответ</b>
          Причины возникновения ситуации и несколько вариантов решения вопроса. Какой жизненный урок Вы сейчас проходите, и что нужно понять для себя.
        </dd>

        <dt className="mt-4 text-lg text-[#858493] leading-none mb-[6px] flex items-center gap-1">
          <Image src={sandClockIcon} alt="" width={24} height={24} />
          60-90 минут
        </dt>
        <dd>
          <b className="block font-bold mb-2">Детальный ответ</b>
          Всесторонний анализ вопроса, поиск ответов в прошлом, развитие событий в будущем. Совет, как поступить в конкретной ситуации. Какой жизненный урок Вы сейчас проходите, и что нужно понять для себя.
        </dd>
      </dl>
      <br />
      <Button className="px-6 font-bold md:hidden">
        Получить консультацию
      </Button>
    </div>
  )
}

export default ConsultDescription
