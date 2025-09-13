"use client"

import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "./index.css"

import { useRef, useState, useEffect } from 'react';
import { Button, Icon, SwiperCard } from '@/shared/ui'
import clsx from 'clsx'

import Image from 'next/image'
import arrowLeft from '@/shared/assets/images/arrow-left.svg'
import arrowRight from '@/shared/assets/images/arrow-right.svg'

import slide1 from '@/shared/assets/images/slide1.svg'
import slide2 from '@/shared/assets/images/slide2.svg'
import slide3 from '@/shared/assets/images/slide3.svg'
import slide4 from '@/shared/assets/images/slide4.svg'
import slide5 from '@/shared/assets/images/slide5.svg'
import slide6 from '@/shared/assets/images/slide6.svg'
import slide7 from '@/shared/assets/images/slide7.svg'

const data = [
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
    borderColor: '#947762',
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

function SamplePrevArrow() {
  return null
}

function SampleNextArrow() {
  return null
}

const ServicesSliderDesktop = ({ className = '' }) => {
  const wrapperRef = useRef()
  let sliderRef = useRef(null);
  // const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [screenSize, setScreenSize] = useState({
    isSmallScreen: false,   // < 1280px
    isExtraSmallScreen: false, // < 1020px
  });


  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setScreenSize({
        isSmallScreen: width < 1280,
        isExtraSmallScreen: width < 1020,
      });
    };
    
    // Initial check
    checkScreenSize();
    
    // Add event listener
    window.addEventListener('resize', checkScreenSize);
    
    // Clean up
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const getSlidesToShow = () => {
    if (screenSize.isExtraSmallScreen) return 2;
    if (screenSize.isSmallScreen) return 3;
    return 4;
  };

  const settings = {
    infinite: true,
    centerPadding: "0px",
    slidesToShow: getSlidesToShow(),
    slidesToScroll: 1,
    speed: 500,
    initialSlide: 0,
    prevArrow: <SamplePrevArrow/>,
    nextArrow: <SampleNextArrow/>,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          centerPadding: "0px",
        }
      },
      {
        breakpoint: 1020,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          centerPadding: "0px",
        }
      }
    ],
  };

  const getMarginLeft = () => {
    if (screenSize.isExtraSmallScreen) return '135px';
    if (screenSize.isSmallScreen) return '70px';
    return '0px';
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
      className={clsx(`
        relative
        w-full
        mx-auto
        max-w-[1200px]
        {{screenSize.isSmallScreen ? "left-4" : "-left-[70px]"}}
      `,
      className
    )}>
      {/* Стрелки с адаптивным позиционированием */}
      <Icon
        style={{transform: 'translateY(-50%)'}}
        className={clsx(
          "absolute top-1/2 cursor-pointer z-10",
          screenSize.isSmallScreen ? "left-4" : "-left-[70px]"
        )}
        type='arrowLeft'
        onClick={previous}
      />
      <Icon
        style={{transform: 'translateY(-50%)'}}
        className={clsx(
          "absolute top-1/2 cursor-pointer z-10",
          screenSize.isSmallScreen ? "right-4" : "-right-[70px]"
        )}
        type='arrowRight'
        onClick={next}
      />

      {/* Основной контейнер слайдера */}
      <div 
        className={clsx(
          "overflow-hidden",
          screenSize.isSmallScreen ? "px-30" : "w-[calc(100%+16px)]"
        )}
        style={{ marginLeft: getMarginLeft() }}
      >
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
              borderColor,
            }) => {
              return (
                <div key={id} className={clsx(
                  screenSize.isSmallScreen ? "px-1" : "px-2"
                )}>
                  <SwiperCard
                    styleProps={{
                      width: screenSize.isSmallScreen ? "100%" : 240,
                      minWidth: screenSize.isSmallScreen ? "auto" : 240,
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
                    borderColor={borderColor}
                    isMobile={false}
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