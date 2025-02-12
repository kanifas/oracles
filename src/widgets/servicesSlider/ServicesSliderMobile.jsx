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
    id: 'dsf8f8',
    title: 'Матрица судьбы',
    subtitle: 'Онлайн-консультация',
    image: slide2,
    link: '/experts?tags=matrix',
    background: '#e3d4c8',
    titleColor: '#1E1D2B',
    subtitleColor: '#858493',
  },
  {
    id: '8dsf8f',
    title: 'Натальная карта',
    subtitle: 'Онлайн-консультация',
    image: slide3,
    link: '/experts?tags=natal',
    background: '#b59f7f',
    titleColor: '#1E1D2B',
    subtitleColor: '#FCF9F7',
  },
  {
    id: 'dsf8f8',
    title: 'Матрица судьбы',
    subtitle: 'Онлайн-консультация',
    image: slide2,
    link: '/experts?tags=matrix',
    background: '#e3d4c8',
    titleColor: '#1E1D2B',
    subtitleColor: '#858493',
  },
  {
    id: '4dadff',
    title: 'Астрология',
    subtitle: 'Онлайн-консультация',
    image: slide4,
    link: '/experts?tags=astro',
    background: '#1e1d2b',
    titleColor: '#FCF9F7',
    subtitleColor: '#858493',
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
    className: "center",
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
      `,
      className
    )}>
      <h2 className="text-xl font-serif mb-4 text-center md:hidden">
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
              // foreground,
            }) => {
              return (
                <div key={id} className='scale-[0.98] frame'>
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
                    link={link}
                  />
                </div>
              )
            })
          }
        </Slider>
      </div>

      <Button className="max-w-80 mx-auto mt-6">
        Получить консультацию
      </Button>
    </div>
  )
}

export default ServicesSlider
