"use client"

import { useState, useRef, useEffect, useCallback } from 'react';
import { Button, SwiperCard } from '@/shared/ui'
import clsx from 'clsx'


import slide1 from '@/shared/assets/images/slide1.svg'
import slide2 from '@/shared/assets/images/slide2.svg'
import slide3 from '@/shared/assets/images/slide3.svg'
import slide4 from '@/shared/assets/images/slide4.svg'

const data = [
  {
    id: 'd7s78f',
    title: 'Расклады Таро 1',
    subtitle: 'Онлайн-консультация',
    image: slide1,
    link: '/catalog?s=taro',
    background: '#f2e8e0',
    titleColor: '#1E1D2B',
    subtitleColor: '#858493',
  },
  {
    id: 'dsf8f8',
    title: 'Матрица судьбы 2',
    subtitle: 'Онлайн-консультация',
    image: slide2,
    link: '/catalog?s=matrix',
    background: '#e3d4c8',
    titleColor: '#1E1D2B',
    subtitleColor: '#858493',
  },
  {
    id: '8dsf8f',
    title: 'Натальная карта 3',
    subtitle: 'Онлайн-консультация',
    image: slide3,
    link: '/catalog?s=natal',
    background: '#b59f7f',
    titleColor: '#1E1D2B',
    subtitleColor: '#FCF9F7',
  },
  {
    id: '4dadff',
    title: 'Астрология 4',
    subtitle: 'Онлайн-консультация',
    image: slide4,
    link: '/catalog?s=astro',
    background: '#1e1d2b',
    titleColor: '#FCF9F7',
    subtitleColor: '#858493',
  },
  {
    id: 'df8e5',
    title: 'Расклады Таро 5',
    subtitle: 'Онлайн-консультация',
    image: slide1,
    link: '/catalog?s=taro',
    background: '#f2e8e0',
    titleColor: '#1E1D2B',
    subtitleColor: '#858493',
  },
  {
    id: 'hhdtwue',
    title: 'Матрица судьбы 6',
    subtitle: 'Онлайн-консультация',
    image: slide2,
    link: '/catalog?s=matrix',
    background: '#e3d4c8',
    titleColor: '#1E1D2B',
    subtitleColor: '#858493',
  },
  {
    id: 'fdg4df56gh46',
    title: 'Натальная карта 7',
    subtitle: 'Онлайн-консультация',
    image: slide3,
    link: '/catalog?s=natal',
    background: '#b59f7f',
    titleColor: '#1E1D2B',
    subtitleColor: '#FCF9F7',
  },
  {
    id: 'dg5df45f47fwg',
    title: 'Астрология 8',
    subtitle: 'Онлайн-консультация',
    image: slide4,
    link: '/catalog?s=astro',
    background: '#1e1d2b',
    titleColor: '#FCF9F7',
    subtitleColor: '#858493',
  },
]

const ServicesSlider = ({ className = '' }) => {
  const gap = 16
  const transition = 'transform 0.3s ease-in-out'
  const wrapperRef = useRef()
  const itemsContainerRef = useRef()

  const [frames, setFrames] = useState([])
  const [viewportW, setViewportW] = useState(window.innerWidth)
  const [frameW, setFrameW] = useState(viewportW / 100 * 82)

  console.log(viewportW);


  const [shift, setShift] = useState(
    ((frameW*2 + gap*2) - ((viewportW-frameW)/2)) * -1
  )

  const prevButtonRef = useRef()
  const nextButtonRef = useRef()

  const linkedListData = data.map((item, index, source) => {
    return {
      ...item,
      prevIndex: index === 0 ? source.length - 1 : index - 1,
      nextIndex: index === source.length - 1 ? 0 : index + 1,
    }
  })

  const scaling = useCallback((once) => {
    let start = performance.now()
    const wrapperRect = wrapperRef.current.getBoundingClientRect()
    const frames = wrapperRef.current.querySelectorAll('.frame')

    requestAnimationFrame(function animate(time) {
      const duration = 200 // продолжительность аниации
      let timeFraction = (time - start) / duration;
      if (timeFraction > 1) timeFraction = 1;

      for (const f of frames) {
        const fRect = f.getBoundingClientRect()

        if (fRect.left > wrapperRect.left && fRect.right < wrapperRect.right) {
          f.style.transform = 'scaleY(1)'
        }
        else if (fRect.left < wrapperRect.left && fRect.right > wrapperRect.left) {
          const coef = (fRect.right - wrapperRect.left) / fRect.width
          const exponent = Math.pow(coef, 1/20)
          f.style.transform = `scaleY(${exponent})`
        }
        else if (fRect.left < wrapperRect.right && fRect.right > wrapperRect.right) {
          const coef = (wrapperRect.right - fRect.left) / fRect.width
          const exponent = Math.pow(coef, 1/20)
          f.style.transform = `scaleY(${exponent})`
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
    setFrames([
      linkedListData.at(-2),
      linkedListData.at(-1),
      linkedListData[0],
      linkedListData[1],
      linkedListData[2]
    ])

    setViewportW(window.innerWidth)
    setFrameW(window.innerWidth / 100 * 82)

    setTimeout(() => {
      scaling(true)
    }, 50)
  }, [])

  function left() {
    setShift(currentShift => currentShift - frameW - gap)
    scaling()
    setTimeout(() => {
      itemsContainerRef.current.style.transition = ''

      setFrames(currentFrames => {
        const nextIndex = currentFrames.at(-1).nextIndex
        return [
          ...currentFrames.slice(1),
          linkedListData[nextIndex]
        ]
      })
      setShift(currentShift => currentShift + frameW + gap)
      setTimeout(() => {
        itemsContainerRef.current.style.transition = transition
      }, 50)
    }, 200)
  }

  function right() {
    setShift(currentShift => currentShift + frameW + gap)
    scaling()
    setTimeout(() => {
      itemsContainerRef.current.style.transition = ''

      setFrames(currentFrames => {
        const prevIndex = currentFrames.at(0).prevIndex
        return [
          linkedListData[prevIndex],
          ...currentFrames.slice(0, -1)
        ]
      })
      setShift(currentShift => currentShift - frameW - gap)
      setTimeout(() => {
        itemsContainerRef.current.style.transition = transition
      }, 50)
    }, 200)
  }

  return (
    <div
      ref={wrapperRef}
      style={{width: viewportW}}
      className={clsx(`
        overflow-hidden
        __w-screen
        -mx-[16px]
        md:w-full
        md:mx-0
      `,
      className
    )}>
      <div ref={prevButtonRef}></div>
      <div ref={nextButtonRef}></div>
      <h2 className="text-xl font-serif mb-4 text-center md:hidden">
        Наши направления
      </h2>

      <h1 className='text-3xl mb-5 flex gap-5'>
        <div onClick={left} className='cursor-pointer'>
          Left
        </div>
        <div onClick={right} className='cursor-pointer'>
          right
        </div>
      </h1>

      <div
        ref={itemsContainerRef}
        className="flex gap-[16px]"
        style={{
          transition: transition,
          transform: `translateX(${shift}px)`
        }}
      >
        {frames.map(({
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
              <SwiperCard
                styleProps={{
                  width: frameW,
                  minWidth: frameW,
                  background: background,
                }}
                className="frame"
                key={id}
                titleColor={titleColor}
                subtitleColor={subtitleColor}
                title={title}
                subtitle={subtitle}
                image={image}
                link={link}
              />
            )
          })}
      </div>

      <Button secondary className="max-w-80 mx-auto mt-6">
        Получить консультацию
      </Button>
    </div>
  )
}

export default ServicesSlider
