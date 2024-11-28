import { ExpertHero, Feedbacks } from '@/widgets'
import { Chips, Hello, ConsultDetails } from '@/shared/ui'
import Image from 'next/image'
import img from '@/shared/assets/images/sample-expert-hero.jpg'
import rune1 from '@/shared/assets/images/rune-taro.svg'
import rune2 from '@/shared/assets/images/rune-rune.svg'
import rune3 from '@/shared/assets/images/rune-psyho.svg'

export default async function ExpertsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const id = (await params).id
  console.log(id);

  return (
    <div className="
      mb-10
      grid
      gap-4
      grid-cols-1
      md:grid-cols-[1fr_328px]
    ">
      <div>
        <ExpertHero />

        <div className="flex md:hidden mt-8 gap-5 text-[#858493]">
          <div>
            <div className="w-12 h-12 bg-[#f2e8e0] rounded-[50px] flex justify-center items-center">
              <Image src={rune1} alt="" />
            </div>
            таролог
          </div>
          <div>
            <div className="w-12 h-12 bg-[#f2e8e0] rounded-[50px] flex justify-center items-center">
              <Image src={rune2} alt="" />
            </div>
            рунолог
          </div>
          <div>
            <div className="w-12 h-12 bg-[#f2e8e0] rounded-[50px] flex justify-center items-center">
              <Image src={rune3} alt="" />
            </div>
            психолог
          </div>
        </div>

        <h2 className="
          mt-8
          text-lg
          leading-5
          font-serif
        ">
          “К таро я пришла в поисках ответов. Карты спасли меня!”
        </h2>

        <Hello/>

        <h2 className="
          mt-8
          text-lg
          leading-none
          font-serif
          mb-3
        ">
          О себе
        </h2>
        <p className="text-base mb-3 leading-[19px]">Практический опыт более 10 лет. Имею классическое психологическое образование и в своей работе использую знания Таро, рун, магии, психологии и психотехник из НЛП.</p>
        <p className="text-base mb-3 leading-[19px]">С удовольствием сделаю для Вас расклады на Таро, а также метафорических или коучинговых колодах. На консультации вы получите не только диагностику значения вопроса, но и наиболее благоприятные вариант решения.</p>

        <h2 className="
          mt-8
          text-lg
          leading-none
          font-serif
          mb-3
        ">
          Работаю со сферами жизни
        </h2>
        <Chips color='#f2e8e0'>
          {[
            'Личная жизнь и семья',
            'Саморазвитие',
            'Деньги и бизнес',
            'Совместимость',
            'Путешествия и переезды'
          ]}
        </Chips>

        <Feedbacks/>

        <div className="md:hidden mt-8">
          <ConsultDetails />
        </div>
      </div>

      <aside className="hidden md:block">
        <ConsultDetails />
        <br />
        <div className="shadow-2xl bg-gray-300 h-52 mt-5 flex items-center justify-center rounded-[10px]">
          Advertising
        </div>
      </aside>
    </div>
  )
}
