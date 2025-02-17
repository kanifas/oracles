"use client"

import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "./index.css"

import { useRef } from 'react';
import { Button, SwiperCard } from '@/shared/ui'
import clsx from 'clsx'

import Image from 'next/image'
import arrowLeft from '@/shared/assets/images/arrow-left.svg'
import arrowRight from '@/shared/assets/images/arrow-right.svg'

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
    // link: '/experts?tags=matrix',
    link: '/profile',
    background: '#e3d4c8',
    titleColor: '#1E1D2B',
    subtitleColor: '#858493',
  },
  {
    id: '8dsf8f',
    title: 'Натальная карта',
    subtitle: 'Онлайн-консультация',
    image: slide3,
    //link: '/experts?tags=natal',
    link: '/profile',
    background: '#b59f7f',
    titleColor: '#1E1D2B',
    subtitleColor: '#FCF9F7',
  },
  {
    id: 'dsf8f8',
    title: 'Матрица судьбы',
    subtitle: 'Онлайн-консультация',
    image: slide2,
    //link: '/experts?tags=matrix',
    link: '/profile',
    background: '#e3d4c8',
    titleColor: '#1E1D2B',
    subtitleColor: '#858493',
  },
  {
    id: '4dadff',
    title: 'Астрология',
    subtitle: 'Онлайн-консультация',
    image: slide4,
    //link: '/experts?tags=astro',
    link: '/profile',
    background: '#5A596D',
    titleColor: '#FCF9F7',
    subtitleColor: '#858493',
  }
]

function SamplePrevArrow() {
  return null
}

function SampleNextArrow() {
  return null
}

const ServicesSliderDesktop = ({ className = '' }) => {
  const wrapperRef = useRef()
  let sliderRef = useRef(null);

  const settings = {
    infinite: true,
    centerPadding: 0,
    slidesToShow: 4,
    slidesToScroll: 1,
    speed: 500,
    initialSlide: 0,
    prevArrow: <SamplePrevArrow/>,
    nextArrow: <SampleNextArrow/>
    // responsive: [
    //   // {
    //   //   breakpoint: 600,
    //   //   settings: {
    //   //     slidesToShow: 2,
    //   //     slidesToScroll: 2,
    //   //     initialSlide: 2
    //   //   }
    //   // },
    //   // {
    //   //   breakpoint: 480,
    //   //   settings: {
    //   //     slidesToShow: 1,
    //   //     slidesToScroll: 1
    //   //   }
    //   // }
    // ]
  };

  const next = () => {
    sliderRef.slickNext();
  };
  const previous = () => {
    sliderRef.slickPrev();
  };

  return (
    <div
      ref={wrapperRef}
      style={{
        //width: viewportW
      }}
      className={clsx(`
        relative
        w-full
      `,
      className
    )}>
      <Image
        alt=""
        className="absolute -left-[60px] top-40 cursor-pointer"
        src={arrowLeft}
        onClick={previous}
        width={20} height={20}
      />
      <Image
        alt=""
        className="absolute -right-[40px] top-40 cursor-pointer"
        src={arrowRight}
        width={20} height={20}
        onClick={next}
      />

      <div className="overflow-hidden w-[calc(100%+16px)] ">
        <Slider
          ref={slider => {
            sliderRef = slider;
          }}
          {...settings}
        >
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
                <div key={id}>
                  <SwiperCard
                    styleProps={{
                      width: 240,
                      minWidth: 240,
                      background: background,
                    }}
                    href={link}
                    className="frame"
                    key={id}
                    titleColor={titleColor}
                    subtitleColor={subtitleColor}
                    title={title}
                    subtitle={subtitle}
                    image={image}
                  />
                </div>
              )
            })
          }
        </Slider>
      </div>

      <Button className="max-w-80 mx-auto mt-10" href="/profile">
        Получить консультацию
      </Button>
    </div>
  )
}

export default ServicesSliderDesktop
