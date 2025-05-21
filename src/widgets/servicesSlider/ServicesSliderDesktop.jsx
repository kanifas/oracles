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
import slide2 from '@/shared/assets/images/slide5.svg'
import slide3 from '@/shared/assets/images/slide6.svg'
import slide4 from '@/shared/assets/images/slide7.svg'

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
  },
  // {
  //   id: 'dsf8f8',
  //   title: 'Матрица судьбы',
  //   subtitle: 'Онлайн-консультация',
  //   image: slide2,
  //   link: '/experts?speciality=654',
  //   background: '#e3d4c8',
  //   titleColor: '#1E1D2B',
  //   subtitleColor: '#858493',
  // },
  // {
  //   id: '8dsf8f',
  //   title: 'Натальная карта',
  //   subtitle: 'Онлайн-консультация',
  //   image: slide3,
  //   link: '/experts?speciality=452',
  //   background: '#D7BD96',
  //   titleColor: '#1E1D2B',
  //   subtitleColor: '#FCF9F7',
  // },
  // {
  //   id: 'dsf8f8',
  //   title: 'Матрица судьбы',
  //   subtitle: 'Онлайн-консультация',
  //   image: slide2,
  //   link: '/experts?speciality=654',
  //   background: '#e3d4c8',
  //   titleColor: '#1E1D2B',
  //   subtitleColor: '#858493',
  // },
  // {
  //   id: '4dadff',
  //   title: 'Астрология',
  //   subtitle: 'Онлайн-консультация',
  //   image: slide4,
  //   link: '/experts?speciality=550',
  //   background: '#856EA4',
  //   titleColor: '#FCF9F7',
  //   subtitleColor: '#858493',
  // }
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
        className="absolute -left-[70px] top-40 cursor-pointer"
        src={arrowLeft}
        width={50} height={50}
        onClick={previous}
      />
      <Image
        alt=""
        className="absolute -right-[70px] top-40 cursor-pointer"
        src={arrowRight}
        width={50} height={50}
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
    </div>
  )
}

export default ServicesSliderDesktop
