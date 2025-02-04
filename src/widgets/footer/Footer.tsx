import { FC } from 'react'
import Image from 'next/image'
import logo from '@/shared/assets/images/footer-logo.svg'
import payMethods from '@/shared/assets/images/pay-methods.svg'
import telegram from '@/shared/assets/images/telegram.svg'
import mail from '@/shared/assets/images/mail.svg'


const Footer: FC = () => {
  return (
    <footer className="row-start-3 bg-footer text-footer-light">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="
          flex
          justify-between
          text-sm
          flex-wrap
          md:flex-nowrap
        ">
          <div className="pb-4 text-base max-w-60 flex flex-col">
            <Image src={logo} alt="Oracles" />
            <h1 className="font-serif leading-5 mt-4">Онлайн консультации с экспертами в области эзотерики</h1>
            <div className="items-end mt-auto pt-3">
              <Image
                src={telegram}
                alt="telegram"
                className="mr-4 inline"
              />
              <Image
                src={mail}
                alt="mail"
                className="inline"
              />
            </div>
          </div>

          <div className="pb-4 flex-[1_1_150px]">
            <h2 className="text-brand-white font-serif text-base mb-3">О нас</h2>
            <ul className="space-y-2 font-bold">
              <li>О сервисе</li>
              <li>Гарантии</li>
              <li>Цены</li>
              <li>Отзывы</li>
              <li>Мы и СМИ</li>
              <li>Сотрудничество</li>
            </ul>
          </div>

          <div className="pb-4 flex-[1_1_150px]">
            <h2 className="text-brand-white font-serif text-base mb-3">Знания</h2>
            <ul className="space-y-2 font-bold">
              <li>Курсы Таро</li>
              <li>Гид по картам Таро</li>
              <li>Гид по Манаре</li>
              <li>Гид по знакам зодиака</li>
              <li>Гороскопы</li>
              <li>Сонник</li>
            </ul>
          </div>

          <div className="pb-4 flex-[1_1_150px] flex flex-col justify-between">
            <div className="mb-6">
              <h2 className="text-brand-white font-serif text-base mb-3">Ищем экспертов в эзотерике</h2>
              <p className="font-bold">Напишите нам о себе и своем опыте работы на info@oracles.ru</p>
            </div>
            <div>
              <h2 className="text-brand-white font-serif text-base mb-3">Способы оплаты</h2>
              <Image
                src={payMethods}
                alt="Способы оплаты"
                className="__saturate-0 __grayscale __opacity-60 "
                style={{
                  mixBlendMode: "luminosity"
                }}
              />
            </div>
          </div>
        </div>

        <div className="text-footer-dark text-xs space-y-4 mt-4">
          <p>Сервис Oracles.ru (18+) может использоваться в информационно-развлекательных целях. Используя сервис, вы принимаете Пользовательское соглашение, Политику конфиденциальности, Правила реферальной программы, Политику cookies и даете согласие на Получение рассылки.</p>
          <p>Эксперты сервиса Oracles.ru не являются членами команды сервиса или его представителями. Oracles.ru тщательно проверяет всех экспертов и дает допуск к работе через сервис, однако не несет ответственности за обещания и утверждения, указанные на страницах экспертов и в отхывах других пользователей об экспертах сервиса.</p>
          <p>© 2024, ООО «Оракулы.ру». При использовании материалов гиперссылка на «Оракулы.ру» обязательна. Юридическая информация: Общество с ограниченной ответственностью «Оракулы.ру», ОГРН 1247700212528, ИНН 7733440950, 125363, г. Москва, вн.тер.г. Муниципальный округ Южное Тушино, ул. Сходненская, дом 25. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
