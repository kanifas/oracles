import { FC } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import logo from '@/shared/assets/images/footer-logo.svg'
import payMethods from '@/shared/assets/images/pay-methods.svg'
// import telegram from '@/shared/assets/images/telegram.svg'
import mail from '@/shared/assets/images/mail.svg'


const Footer: FC = () => {
  return (
    <footer className="bg-footer text-footer-light">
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
              {/* <Image
                src={telegram}
                alt="telegram"
                className="mr-4 inline"
              /> */}
              <Link href="mailto:support@oracles.ru">
                <Image
                  src={mail}
                  alt="mail"
                  className="inline"
                />
              </Link>
            </div>
          </div>

          <div className="pb-4 flex-[1_1_150px]">
            {/* <h2 className="text-brand-white font-serif text-base mb-3">О нас</h2>
            <ul className="space-y-2 font-bold">
              <li>О сервисе</li>
              <li>Гарантии</li>
              <li>Цены</li>
              <li>Отзывы</li>
              <li>Мы и СМИ</li>
              <li>Сотрудничество</li>
            </ul> */}
          </div>

          <div className="pb-4 flex-[1_1_150px]">
            {/* <h2 className="text-brand-white font-serif text-base mb-3">Знания</h2>
            <ul className="space-y-2 font-bold">
              <li>Курсы Карт</li>
              <li>Гид по картам</li>
              <li>Гид по Манаре</li>
              <li>Гид по знакам зодиака</li>
              <li>Гороскопы</li>
              <li>Сонник</li>
            </ul> */}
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
        
        <div className="text-footer-dark text-base space-y-4 mt-4">
          <p>
            Сервис Oracles.ru (18+) может использоваться в информационно-развлекательных целях.
            Используя сервис, вы принимаете{' '}
            <Link href="/user_agreement" className="font-bold text-nowrap text-white" target="_blank">
              Пользовательское соглашение
            </Link>,{' '}
            <Link href="/privacy_policy" className="font-bold text-nowrap text-white" target="_blank">
              Политику конфиденциальности
            </Link>,       
            Правила реферальной программы,
            Политику cookies и даете согласие на{' '}
            <Link href="/consent_mailing" className="font-bold text-nowrap text-white" target="_blank">
              Получение рассылки
            </Link>.
          </p>
          <p>
            Эксперты сервиса Oracles.ru не являются членами команды сервиса или его представителями.
            Oracles.ru тщательно проверяет всех экспертов и дает допуск к работе через сервис,
            однако не несет ответственности за обещания и утверждения,
            указанные на страницах экспертов и в отхывах других пользователей об экспертах сервиса.
          </p>
          <p>
            ОБЩЕСТВО С ОГРАНИЧЕННОЙ ОТВЕТСТВЕННОСТЬЮ &quot;СНИЗИМ.РУ&quot;
            ИНН: 7733440950 ОГРН: 1247700212528
            Юридический адрес компании: 144003, Московская область, г.о. Электросталь, ПР-КТ ЛЕНИНА, Д. 44/14, ПОМЕЩ. 43
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
