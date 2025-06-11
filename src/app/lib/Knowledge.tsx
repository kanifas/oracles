"use client";
import { useEffect, useRef, useState } from 'react';
import Link from "next/link";

export default function Knowledge() {
  const masonryInstance = useRef<any>(null);
  const [isMasonryReady, setIsMasonryReady] = useState(false);

  useEffect(() => {
    let msnry: any;
    
    const initMasonry = async () => {
      // @ts-ignore
      const Masonry = (await import('masonry-layout')).default;
      
      msnry = new Masonry('#masonry_layout', {
        itemSelector: '#masonry_layout .item',
        columnWidth: '.item',
        gutter: 20,
        horizontalOrder: true,
        percentPosition: true
      });

      masonryInstance.current = msnry;
      setIsMasonryReady(true);
    };

    const handleResize = () => {
      if (masonryInstance.current) {
        masonryInstance.current.layout();
      }
    };

    initMasonry();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (masonryInstance.current) {
        masonryInstance.current.destroy();
      }
    };
  }, []);

  return (
    <>
      <h1 className="font-serif text-2xl mb-2 leading-none">
        Каталог знаний по тематикам
      </h1>

      <p className="text-[15px]">На этой странице Вы можете найти ссылки на статьи из раздела “Знания”, посвященные конкретным тематикам. Выберите интересующие вас специализацию и категорию - список тем внутри них представлен в алфавитном порядке.</p>
      
      {/* <Link className="underline hover:text-brand-violet" href="/lib/tarot-for-war">
        Таро на войну
      </Link> */}
      
      <div 
        id="masonry_layout" 
        className="mt-8"
        style={{ 
          opacity: isMasonryReady ? 1 : 0,
          transition: 'opacity 0.3s ease'
        }}
      >
        {/* <div className="item" style={{background: '#EBE6F1 url("/images/pictogram_tarot.svg") no-repeat right 16px top 16px'}}>
          <h2>Таро</h2>
          <h3>Любовь и отношения</h3>
          <ul>
            <li><Link href="">Куда пропал</Link></li>
            <li><Link href="">На ближайшие отношения</Link></li>
            <li><Link href="">На будущую любовь</Link></li>
            <li><Link href="">На бывшего</Link></li>
            <li><Link href="">На бывшие отношения</Link></li>
            <li><Link href="">На взаимность</Link></li>
            <li><Link href="">На встречу</Link></li>
            <li><Link href="">На женатого</Link></li>
            <li><Link href="">На загаданного мужчину</Link></li>
            <li><Link href="">На измену</Link></li>
            <li><Link href="">На личную жизнь</Link></li>
            <li><Link href="">На любимую</Link></li>
            <li><Link href="">На любовный треугольник</Link></li>
            <li><Link href="">На мысли мужчины</Link></li>
            <li><Link href="">На партнера</Link></li>
            <li><Link href="">На пауза или конец</Link></li>
            <li><Link href="">На почему молчит</Link></li>
            <li><Link href="">На свадьбу</Link></li>
            <li><Link href="">На секс (интим)</Link></li>
            <li><Link href="">На совместимость</Link></li>
            <li><Link href="">На соперницу</Link></li>
            <li><Link href="">На ссору</Link></li>
            <li><Link href="">На чувства женщины</Link></li>
            <li><Link href="">На чувства мужчины</Link></li>
            <li><Link href="">Что он думает</Link></li>
          </ul>

          <h3>Деньги и карьера</h3>
          <ul>
            <li><Link href="">На бизнес (дело)</Link></li>
            <li><Link href="">На возврат долга</Link></li>
            <li><Link href="">На деньги (финансы) (денежный поток)</Link></li>
            <li><Link href="">На ипотеку</Link></li>
            <li><Link href="">На карьеру (карьерный рост)</Link></li>
            <li><Link href="">На начальника</Link></li>
            <li><Link href="">На недвижимость (квартиру) (дом)</Link></li>
            <li><Link href="">На покупку машины (автомобиля)</Link></li>
            <li><Link href="">На профессию</Link></li>
            <li><Link href="">На работу</Link></li>
            <li><Link href="">На увольнение</Link></li>
          </ul>

          <h3>Саморазвитие</h3>
          <ul>
            <li><Link href="">На будущее</Link></li>
            <li><Link href="">На личность</Link></li>
            <li><Link href="">На магические способности</Link></li>
            <li><Link href="">На перспективу</Link></li>
            <li><Link href="">На предназначение</Link></li>
            <li><Link href="">На судьбу</Link></li>
            <li><Link href="">На учебу</Link></li>
            <li><Link href="">На экзамен</Link></li>
          </ul>

          <h3>Здоровье</h3>
          <ul>
            <li><Link href="">На беременность</Link></li>
            <li><Link href="">На болезнь</Link></li>
            <li><Link href="">На внешность</Link></li>
            <li><Link href="">На исцеление</Link></li>
            <li><Link href="">На операцию</Link></li>
            <li><Link href="">На пол ребенка</Link></li>
            <li><Link href="">На похудение</Link></li>
          </ul>

          <h3>На семью</h3>
          <ul>
            <li><Link href="">На мужа</Link></li>
            <li><Link href="">На жену</Link></li>
            <li><Link href="">На развод</Link></li>
            <li><Link href="">На сына</Link></li>
            <li><Link href="">На дочь</Link></li>
          </ul>

          <h3>Прочие</h3>
          <ul>
            <li><Link href="">На ближайший год</Link></li>
            <li><Link href="">На близнецов</Link></li>
            <li><Link href="">На весы</Link></li>
            <li><Link href="">На водолея</Link></li>
            <li><Link href="">На врага</Link></li>
            <li><Link href="">На год</Link></li>
            <li><Link href="">На дату</Link></li>
            <li><Link href="">На деву</Link></li>
            <li><Link href="">На действия</Link></li>
            <li><Link href="">На день рождения</Link></li>
            <li><Link href="">На другого человека</Link></li>
            <li><Link href="">На дружбу</Link></li>
            <li><Link href="">На желание</Link></li>
            <li><Link href="">На завтра</Link></li>
            <li><Link href="">На козерогов</Link></li>
            <li><Link href="">На льва</Link></li>
            <li><Link href="">На месяц</Link></li>
            <li><Link href="">На мечту</Link></li>
            <li><Link href="">На мысли</Link></li>
            <li><Link href="">На неделю</Link></li>
            <li><Link href="">На овна</Link></li>
            <li><Link href="">На переезд</Link></li>
            <li><Link href="">На прошлое</Link></li>
            <li><Link href="">На рака</Link></li>
            <li><Link href="">На рыб</Link></li>
            <li><Link href="">На СВО</Link></li>
            <li><Link href="">На ситуацию</Link></li>
            <li><Link href="">На скорпиона</Link></li>
            <li><Link href="">На смерть</Link></li>
            <li><Link href="">На события</Link></li>
            <li><Link href="">На стрельца</Link></li>
            <li><Link href="">На тельца</Link></li>
            <li><Link href="">На удачу</Link></li>
            <li><Link href="">На умершего</Link></li>
            <li><Link href="">На что меня ждет</Link></li>
          </ul>
        </div> */}


        {/* <div className="item" style={{background: '#EBE6F1 url("/images/pictogram_psychics.svg") no-repeat right 16px top 16px'}}>
          <h2>Экстрасенсы</h2>
          <h3>Любовь и отношения</h3>
          <h3>Деньги и карьера</h3>
          <h3>Саморазвитие</h3>
          <h3>Здоровье</h3>
          <h3>На семью</h3>
          <h3>Прочие</h3>
          <ul>
            <li><Link href=""></Link></li>            
          </ul>
        </div> */}


        <div className="item" style={{background: '#EBE6F1 url("/images/pictogram_astrologers.svg") no-repeat right 16px top 16px'}}>
          <h2>Астрология</h2>
          <h3>Любовь и отношения</h3>
          <ul>
            <li><Link href="/experts?speciality=550&category=453&tag=947">Гороскоп личной жизни</Link></li>
            {/* <li><Link href="">Гороскоп на встречу с мужем</Link></li>
            <li><Link href="">Совместимость по гороскопу (синастрия)</Link></li> */}
          </ul>
          <h3>Деньги и карьера</h3>
          <ul>
            <li><Link href="/experts?speciality=550&category=479&tag=954">Карьерный гороскоп</Link></li>
            {/* <li><Link href="">Финансовый гороскоп</Link></li> */}
          </ul>
          {/* <h3>Саморазвитие</h3>
          <ul>
            <li><Link href="">Личный (персональный) гороскоп</Link></li>
            <li><Link href="">Ректификация</Link></li>
            <li><Link href="">Соляр</Link></li>
          </ul> */}
          <h3>Здоровье</h3>
          <ul>
            <li><Link href="/experts?speciality=550&category=500&tag=966">Гороскоп здоровья</Link></li>
          </ul>
          <h3>Прочие</h3>
          <ul>
            <li><Link href="/experts?speciality=550&category=514&tag=974">Сопровождение бизнеса</Link></li>
            {/* <li><Link href="">Ведический астролог</Link></li>
            <li><Link href="">Хорарный астролог</Link></li> */}
          </ul>
        </div>


        <div className="item" style={{background: '#EBE6F1 url("/images/pictogram_numerologists.svg") no-repeat right 16px top 16px'}}>
          <h2>Нумерология</h2>
          <h3>Любовь и отношения</h3>
          <ul>
            {/* <li><Link href="">Дата свадьбы по нумерологии (когда выйду замуж)</Link></li>
            <li><Link href="">Нумерология брака</Link></li>
            <li><Link href="">Нумерология номера машины (автомобиля)</Link></li>
            <li><Link href="">Нумерология пары</Link></li> */}
            <li><Link href="/experts?speciality=677&category=453&tag=1168">Совместимость по дате рождения</Link></li>
          </ul>
          <h3>Деньги и карьера</h3>
          <ul>
            {/* <li><Link href="">Денежная нумерология (финансовая)</Link></li> */}
            <li><Link href="/experts?speciality=677&category=479&tag=1181">Нумерология бизнеса</Link></li>
          </ul>
          <h3>Саморазвитие</h3>
          <ul>
            {/* <li><Link href="">Анализ личности</Link></li> */}
            <li><Link href="/experts?speciality=677&category=491&tag=1186">Нумерология души</Link></li>            
          </ul>
          <h3>Здоровье</h3>
          <ul>
            <li><Link href="/experts?speciality=677&category=500&tag=1189">Нумерология беременности</Link></li>
          </ul>
          <h3>На семью</h3>
          <ul>
            <li><Link href="/experts?speciality=677&category=508&tag=1192">Детская нумерология</Link></li>
          </ul>
          <h3>Прочие</h3>
          <ul>
            <li><Link href="/experts?speciality=677&category=514&tag=1221">Ангельская нумерология</Link></li>
            {/* <li><Link href="">Ведическая нумерология</Link></li>
            <li><Link href="">Квантовая нумерология</Link></li>
            <li><Link href="">Нумерологический прогноз на год</Link></li>
            <li><Link href="">Нумерологический прогноз на день</Link></li>
            <li><Link href="">Нумерологический прогноз на месяц</Link></li>
            <li><Link href="">Нумерология имени и фамилии</Link></li>
            <li><Link href="">Нумерология имени отчества</Link></li>
            <li><Link href="">Нумерология по дате пифагора</Link></li>
            <li><Link href="">Нумерология по номеру телефона</Link></li>
            <li><Link href="">Нумерология смерти</Link></li>
            <li><Link href="">Предназначение по нумерологии</Link></li>
            <li><Link href="">Пятиконечная звезда нумерология</Link></li>
            <li><Link href="">Рассчитать квадрат нумерологии</Link></li>
            <li><Link href="">Треугольник нумерология</Link></li> */}
          </ul>
        </div>


        {/* <div className="item" style={{background: '#EBE6F1 url("/images/pictogram_runologists.svg") no-repeat right 16px top 16px'}}>
          <h2>Рунологи</h2>
          <h3>Любовь и отношения</h3>
          <ul>
            <li><Link href="">Гадание рунами на бывшего</Link></li>
            <li><Link href="">Гадание рунами на измену</Link></li>
            <li><Link href="">Гадание рунами на имя мужчины</Link></li>
            <li><Link href="">Гадание рунами на любовный треугольник</Link></li>
            <li><Link href="">Гадание рунами на любовь</Link></li>
            <li><Link href="">Гадание рунами на мужчину (парня)</Link></li>
            <li><Link href="">Гадание рунами на отношения (будем вместе)</Link></li>
            <li><Link href="">Гадание рунами на привлечение</Link></li>
            <li><Link href="">Гадание рунами на совместимость</Link></li>
            <li><Link href="">Гадание рунами на соперницу</Link></li>
            <li><Link href="">Гадание рунами на чувства</Link></li>
          </ul>
          <h3>Деньги и карьера</h3>
          <ul>
            <li><Link href="">Гадание рунами на работу</Link></li>
            <li><Link href="">Гадание рунами на финансы (деньги)</Link></li>            
          </ul>
          <h3>Саморазвитие</h3>
          <ul>
            <li><Link href=""></Link></li>
          </ul>
          <h3>Здоровье</h3>
          <ul>
            <li><Link href="">Гадание рунами на беременность (на ребенка)</Link></li>
            <li><Link href="">Гадание рунами на внешность</Link></li>
            <li><Link href="">Гадание рунами на здоровье</Link></li>
          </ul>
          <h3>На семью</h3>
          <ul>
            <li><Link href=""></Link></li>
          </ul>
          <h3>Прочие</h3>
          <ul>
            <li><Link href="">Гадание рунами да нет</Link></li>
            <li><Link href="">Гадание рунами на будущее</Link></li>
            <li><Link href="">Гадание рунами на врага</Link></li>
            <li><Link href="">Гадание рунами на год</Link></li>
            <li><Link href="">Гадание рунами на порчу</Link></li>
            <li><Link href="">Гадание рунами на ситуацию</Link></li>
            <li><Link href="">На германских рунах «Старший Футарк» </Link></li>
            <li><Link href="">На одной рунах</Link></li>
            <li><Link href="">На скандинавских рунах</Link></li>
            <li><Link href="">На славянских рунах</Link></li>
            <li><Link href="">На трех рунах</Link></li>
          </ul>
        </div> */}


        <div className="item" style={{background: '#EBE6F1 url("/images/pictogram_divination.svg") no-repeat right 16px top 16px'}}>
          <h2>Гадания</h2>
          <h3>Любовь и отношения</h3>
          <ul>
            {/* <li><Link href="">На будут ли вместе</Link></li>
            <li><Link href="">На бывшего</Link></li>
            <li><Link href="">На бывшего мужа</Link></li>
            <li><Link href="">На бывшую</Link></li>
            <li><Link href="">На вернется ли</Link></li>
            <li><Link href="">На встречу</Link></li>
            <li><Link href="">На девушку (женщину)</Link></li> */}
            <li><Link href="/experts?speciality=569&category=453&tag=995">На женатого</Link></li>            
            {/* <li><Link href="">На знакомство</Link></li>
            <li><Link href="">На измену</Link></li>
            <li><Link href="">На измену жены</Link></li>
            <li><Link href="">На любима ли я им</Link></li>
            <li><Link href="">На любовницу</Link></li>
            <li><Link href="">На любовь</Link></li>
            <li><Link href="">На мужчину (парня)</Link></li>
            <li><Link href="">На отношения</Link></li>
            <li><Link href="">На расставание</Link></li>
            <li><Link href="">На секс</Link></li>
            <li><Link href="">На соперницу</Link></li>
            <li><Link href="">На суженого</Link></li>
            <li><Link href="">На что думает обо мне</Link></li>
            <li><Link href="">На чувства</Link></li> */}
          </ul>
          <h3>Деньги и карьера</h3>
          <ul>
            {/* <li><Link href="">На бизнес</Link></li>
            <li><Link href="">На деньги</Link></li> */}
            <li><Link href="/experts?speciality=569&category=479&tag=1028">На карьеру</Link></li>
            {/* <li><Link href="">На повышение в должности</Link></li>
            <li><Link href="">На покупку квартиры</Link></li>
            <li><Link href="">На работу</Link></li>
            <li><Link href="">На увольнение</Link></li>
            <li><Link href="">На финансы</Link></li> */}
          </ul>
          <h3>Саморазвитие</h3>
          <ul>
            {/* <li><Link href="">На талант</Link></li>
            <li><Link href="">На учебу</Link></li> */}
            <li><Link href="/experts?speciality=569&category=491&tag=1039">На экзамен</Link></li>            
          </ul>
          {/* <h3>Здоровье</h3>
          <ul>
            <li><Link href="">На беременность</Link></li>
            <li><Link href="">На исход болезни</Link></li>
            <li><Link href="">На пол ребенка</Link></li>            
          </ul> */}
          <h3>На семью</h3>
          <ul>
            {/* <li><Link href="">На детей</Link></li> */}
            <li><Link href="/experts?speciality=569&category=508&tag=1053">На жену</Link></li>
            {/* <li><Link href="">На маму</Link></li>
            <li><Link href="">На мужа</Link></li>
            <li><Link href="">На развод</Link></li>
            <li><Link href="">На сына</Link></li> */}
          </ul>
          <h3>Прочие</h3>
          <ul>
            {/* <li><Link href="">На ближайшее будущее</Link></li>
            <li><Link href="">На близнеца</Link></li>
            <li><Link href="">На будущее</Link></li>
            <li><Link href="">На весы</Link></li>
            <li><Link href="">На вечер</Link></li>
            <li><Link href="">На водолея</Link></li>
            <li><Link href="">На вопрос</Link></li>
            <li><Link href="">На грехи</Link></li>
            <li><Link href="">На да нет</Link></li>
            <li><Link href="">На дату</Link></li>
            <li><Link href="">На деву</Link></li>
            <li><Link href="">На день</Link></li>
            <li><Link href="">На дорогу</Link></li>
            <li><Link href="">На друзей</Link></li>
            <li><Link href="">На желание</Link></li>
            <li><Link href="">На жизнь</Link></li>
            <li><Link href="">На имя и фамилию</Link></li> */}
            <li><Link href="/experts?speciality=569&category=514&tag=1108">На козерога</Link></li>
            {/* <li><Link href="">На льва</Link></li>
            <li><Link href="">На мысли</Link></li>
            <li><Link href="">На новый год</Link></li>
            <li><Link href="">На овна</Link></li>
            <li><Link href="">На перемены</Link></li>
            <li><Link href="">На порчу</Link></li>
            <li><Link href="">На правду</Link></li>
            <li><Link href="">На предсказание</Link></li>
            <li><Link href="">На прошлое</Link></li>
            <li><Link href="">На рака</Link></li>
            <li><Link href="">На рыбу</Link></li>
            <li><Link href="">На сейчас</Link></li>
            <li><Link href="">На ситуацию</Link></li>
            <li><Link href="">На скорпиона</Link></li>
            <li><Link href="">На стрельца</Link></li>
            <li><Link href="">На судьбу</Link></li>
            <li><Link href="">На тельца</Link></li>
            <li><Link href="">На точный ответ</Link></li> */}
          </ul>
        </div>

        <div className="item" style={{background: '#EBE6F1 url("/images/pictogram_matrix.svg") no-repeat right 16px top 16px'}}>
          <h2>Матрица судьбы</h2>
          <h3>Любовь и отношения</h3>
          <ul>
            {/* <li><Link href="">Для пар</Link></li>
            <li><Link href="">На брак</Link></li>
            <li><Link href="">На двоих</Link></li> */}
            <li><Link href="/experts?speciality=654&category=453&tag=1138">На отношения</Link></li>
            {/* <li><Link href="">На партнера</Link></li>
            <li><Link href="">На совместимость</Link></li> */}
          </ul>
          {/* <h3>Деньги и карьера</h3>
          <ul>
            <li><Link href="">На профессию</Link></li>
            <li><Link href="">На работу</Link></li>
            <li><Link href="">На финансы</Link></li>
          </ul> */}
          <h3>Саморазвитие</h3>
          <ul>
            <li><Link href="/experts?speciality=654&category=491&tag=841">На предназначение</Link></li>
            {/* <li><Link href="">Персональная</Link></li> */}
          </ul>
          <h3>Здоровье</h3>
          <ul>
            <li><Link href="/experts?speciality=654&category=500&tag=850">На беременность</Link></li>
          </ul>
          <h3>На семью</h3>
          <ul>
            <li><Link href="/experts?speciality=654&category=508&tag=1160">Детская</Link></li>
          </ul>
          <h3>Прочие</h3>
          <ul>
            {/* <li><Link href="">На будущее</Link></li>
            <li><Link href="">На жизнь</Link></li> */}
            <li><Link href="/experts?speciality=654&category=514&tag=892">На смерть</Link></li>
          </ul>
        </div>
      </div>
    </>
  );
}