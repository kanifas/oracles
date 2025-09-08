"use client"

import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "./index.css"

import { useRef, useEffect, useCallback } from 'react';
import { Button, SwiperCard } from '@/shared/ui'
import clsx from 'clsx'


import slide1 from '@/shared/assets/images/slide1.svg'
import slide2 from '@/shared/assets/images/slide2.svg'
import slide3 from '@/shared/assets/images/slide3.svg'
import slide4 from '@/shared/assets/images/slide4.svg'
import slide5 from '@/shared/assets/images/slide5.svg'
import slide6 from '@/shared/assets/images/slide6.svg'
import slide7 from '@/shared/assets/images/slide7.svg'

const data = [
  // {
  //   id: 'd7s78f',
  //   title: 'Расклады Таро',
  //   subtitle: 'Онлайн-консультация',
  //   image: slide1,
  //   link: '/experts?tags=taro',
  //   background: '#f2e8e0',
  //   titleColor: '#1E1D2B',
  //   subtitleColor: '#858493',
  // },
  {
    id: '4dadff',
    title: 'Астрология',
    subtitle: 'Онлайн-консультация',
    image: slide1,
    link: '/experts?speciality=550',
    background: '#493C5C',
    titleColor: '#FFF',
    subtitleColor: '#F0E7E1',
    borderColor: '#CDC0DF',
  },
  {
    id: '2darfy',
    title: 'Гадания',
    subtitle: 'Онлайн-консультация',
    image: slide2,
    link: '/experts?speciality=569',
    background: '#9CAB93',
    titleColor: '#FFF',
    subtitleColor: '#FCF9F7',
    borderColor: '#4E6142',
  },
  {
    id: 'dsf8f8',
    title: 'Матрица судьбы',
    subtitle: 'Онлайн-консультация',
    image: slide3,
    link: '/experts?speciality=654',
    background: '#DBCEBE',
    titleColor: '#1E1D2B',
    subtitleColor: '#858493',
    borderColor: '#A1845F',
  },
  {
    id: 'tyf6f5',
    title: 'Нумерология',
    subtitle: 'Онлайн-консультация',
    image: slide4,
    link: '/experts?speciality=677',
    background: '#DFCDD2',
    titleColor: '#1E1D2B',
    subtitleColor: '#858493',
    borderColor: '#7F595A',
  },
  {
    id: 'ugr6w9',
    title: 'Экстрасенсы',
    subtitle: 'Онлайн-консультация',
    image: slide5,
    link: '/experts?speciality=710',
    background: '#E0E1F2',
    titleColor: '#1E1D2B',
    subtitleColor: '#858493',
    borderColor: '#84739B',
  },
  {
    id: 'wiy6w1',
    title: 'Рунология',
    subtitle: 'Онлайн-консультация',
    image: slide6,
    link: '/experts?speciality=717',
    background: '#C8B1A0',
    titleColor: '#1E1D2B',
    subtitleColor: '#FFF',
    borderColor: '#84739B',
  },
  {
    id: 'u8iuw1',
    title: 'Карты',
    subtitle: 'Онлайн-консультация',
    image: slide7,
    link: '/experts?speciality=452',
    background: '#69606B',
    titleColor: '#FFF',
    subtitleColor: '#F0E7E1',
    borderColor: '#D6BB83',
  },
  {
    id: 'sg90fg09fd',
    title: 'Чакры',
    subtitle: 'Онлайн-консультация',
    image: slide7,
    link: '/experts?speciality=2546',
    background: '#A76B9D',
    titleColor: '#FFF',
    subtitleColor: '#F0E7E1',
    borderColor: '#E4B6DC',
  },
]

const ServicesSlider = ({ className = '' }) => {
  const wrapperRef = useRef()

  const scaling = useCallback((once) => {
    let start = performance.now()
    const wrapperRect = wrapperRef.current.getBoundingClientRect()
    const frames = wrapperRef.current.querySelectorAll('.frame')

    return requestAnimationFrame(function animate(time) {
      const duration = 3000 // продолжительность аниации
      let timeFraction = (time - start) / duration;
      if (timeFraction > 1) timeFraction = 1;

      for (const f of frames) {
        const fRect = f.getBoundingClientRect()

        if (fRect.left > wrapperRect.left && fRect.right < wrapperRect.right) {
          f.style.transform = 'scale(1)'
        }
        else if (fRect.left < wrapperRect.left && fRect.right > wrapperRect.left) {
          const coef = (fRect.right - wrapperRect.left) / fRect.width
          let scaleY = Math.pow(coef, 1/10)
          // if (exponent > 0.98) {
          //   exponent = 0.98
          // }
          if (scaleY < 0.94) {
            scaleY = 0.94
          }
          f.style.transform = `scale(0.94, ${scaleY})`
        }
        else if (fRect.left < wrapperRect.right && fRect.right > wrapperRect.right) {
          const coef = (wrapperRect.right - fRect.left) / fRect.width
          let scaleY = Math.pow(coef, 1/10)
          // if (exponent > 0.98) {
          //   exponent = 0.98
          // }
          if (scaleY < 0.94) {
            scaleY = 0.94
          }
          f.style.transform = `scale(0.94, ${scaleY})`
        }
        else {
          f.style.transform = ''
        }
      }

      if (!once && timeFraction < 1){
        requestAnimationFrame(animate);
      }
    })
  }, [])

  useEffect(() => {
    wrapperRef.current.ontouchstart = () => {
      scaling()
    }
    scaling()
  }, [scaling])

  const settings = {
    className: "center mobile-slider",
    centerMode: true,
    infinite: true,
    centerPadding: 0,
    slidesToShow: 1,
    //slidesToScroll: 1,
    speed: 300,
    initialSlide: 0,
    prevArrow: <SamplePrevArrow/>,
    nextArrow: <SampleNextArrow/>,
    responsive: [
      // {
      //   breakpoint: 600,
      //   settings: {
      //     slidesToShow: 2,
      //     slidesToScroll: 2,
      //     initialSlide: 2
      //   }
      // },
      // {
      //   breakpoint: 480,
      //   settings: {
      //     slidesToShow: 1,
      //     slidesToScroll: 1
      //   }
      // }
    ]
  };

  function SamplePrevArrow() {
    return null
  }

  function SampleNextArrow() {
    return null
  }

  return (
    <div
      ref={wrapperRef}
      style={{
        //width: viewportW
      }}
      className={clsx(`
        overflow-hidden
        w-screen
        -mx-[16px]
        md:w-full
        md:mx-0
        test
      `,
      className
    )}>
      <h2 className="text-2xl font-serif mb-4 text-center md:hidden">
        Наши направления
      </h2>

      <div
        style={{
          width: '80vw',
          marginLeft: '10vw'
        }}
      >
        <Slider {...settings}>
          {data.map(({
              id,
              title,
              subtitle,
              image,
              link,
              background,
              titleColor,
              subtitleColor,
              borderColor,
              // foreground,
            }) => {
              return (
                <div key={id} className='scale-[0.98] frame h-full'>
                  <SwiperCard
                    styleProps={{
                      width: '80vw',
                      minWidth: '80vw',
                      background: background,
                    }}
                    className="frame"
                    href={link}
                    key={id}
                    titleColor={titleColor}
                    subtitleColor={subtitleColor}
                    title={title}
                    subtitle={subtitle}
                    image={image}
                    isMobile={true}
                    borderColor={borderColor}
                  />
                </div>
              )
            })
          }
        </Slider>
      </div>
    </div>
  )
}

export default ServicesSlider
