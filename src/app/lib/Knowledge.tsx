"use client";
import { useEffect, useRef, useState } from 'react';
import Link from "next/link";
import Masonry from 'masonry-layout';

export default function Knowledge() {
  const masonryInstance = useRef<Masonry | null>(null);
  const [isMasonryReady, setIsMasonryReady] = useState(false);

  useEffect(() => {
  let msnry: Masonry;
    
  const initMasonry = async () => {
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
         
          </ul>
        </div>


        


        <div className="item" style={{background: '#EBE6F1 url("/images/pictogram_divination.svg") no-repeat right 16px top 16px'}}>
          <h2>Гадания</h2>
          <h3>Любовь и отношения</h3>
          <ul>
           
            <li><Link href="/experts?speciality=569&category=453&tag=995">На женатого</Link></li>            
            
          </ul>
          <h3>Деньги и карьера</h3>
          <ul>
            {/* <li><Link href="">На бизнес</Link></li>
            <li><Link href="">На деньги</Link></li> */}
            <li><Link href="/experts?speciality=569&category=479&tag=1028">На карьеру</Link></li>
            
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
            
          </ul>
          <h3>Прочие</h3>
          <ul>
           
            <li><Link href="/experts?speciality=569&category=514&tag=1108">На козерога</Link></li>
            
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