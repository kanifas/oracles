import { FC } from 'react'
import Image from 'next/image'
import { Rating } from '@/shared/ui'
import { IExpert } from '@/shared/types'
import accountDefaultAvatar from '@/shared/assets/images/account_default_avatar.svg'

interface IProps extends Pick<IExpert, 'name' | 'avatar' | 'photo' | 'categories' | 'specialty' | 'brief' | 'description' | 'slogan' | 'voice' | 'rating'> {
  onAvatarChange?: (f: File) => void
}

const ExpertPersonal:FC<IProps> = ({
  // name = '',
  avatar = accountDefaultAvatar,
  // photo = '',
  /*
  sex,
  categories,
  specialty,
  brief,
  description,
  slogan,
  voice,
  rating,
  */
}) => {
  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Информация о профиле
      </h2>

      <div className="bg-peach rounded-[10px] p-4">
        <div className="flex gap-4 mb-[26px]">
          <Image
            src={avatar}
            alt=""
            width={120}
            height={120}
            className="rounded-[10px] w-[120px] h-[120px]"
          />

          <div>
            <Rating value={4.5} className="" />
            <h3 className="text-lg leading-none mt-4">Марина Лунная</h3>
            <div className="text-sm leading-none text-[#858493]">Психолог</div>
          </div>
        </div>

        <h4 className="text-[#1E1D2B] mt-5 mb-2 font-serif">Описание краткое</h4>
        <div className="text-[15px] text-[#858493] leading-[19px]">
          Имею классическое психологическое образование и в своей работе использую знания Таро, рун, магии, психологии и психотехник из НЛП.
        </div>

        <h4 className="text-[#1E1D2B] mt-5 mb-2 font-serif">Описание полное</h4>
        <div className="text-[15px] text-[#858493] leading-[19px]">
          Практический опыт более 10 лет. Имею классическое психологическое образование и в своей работе использую знания Таро, рун, магии, психологии и психотехник из НЛП.
          <br/><br/>С удовольствием сделаю для Вас расклады на Таро, а также метафорических или коучинговых колодах. На консультации вы получите не только диагностику значения вопроса, но и наиболее благоприятные вариант решения.
        </div>

        <h4 className="text-[#1E1D2B] mt-5 mb-2 font-serif">Девиз</h4>
        <div className="text-[15px] text-[#858493] leading-[19px]">
          К таро я пришла в поисках ответов. Карты спасли меня!
        </div>

        <h4 className="text-[#1E1D2B] mt-5 mb-2 font-serif">Работа со сферами жизни</h4>
        <div className="text-[15px] text-[#858493] leading-[19px]">
          Личная жизнь и семья, саморазвитие, деньги и бизнес, совместимость, путешествия и переезды.
        </div>

        <div className="w-full h-px bg-[#858493] my-5" />

        <div className="text-[#1E1D2B] text-sm leading-[19px]">
          Для внесения изменений в регистрационные данные и экспертную информацию напишите нам на почту: info@oracles.com
        </div>
      </div>
    </div>
  )
}

export default ExpertPersonal
