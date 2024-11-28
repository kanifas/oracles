"use client"
import clsx from 'clsx'
import { useEffect, useRef, useState } from "react"
import Image from 'next/image'
import playIcon from '@/shared/assets/images/play.svg'

export const Hello = () => {
  const player = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    console.log(player.current);
  }, [])

  const onPlayClick = () => {
    if (!player.current) {
      return
    }
    if (!isPlaying) {
      player.current.play()
      setIsPlaying(true)
    } else {
      player.current.pause()
      setIsPlaying(false)
    }
  }

  return (
    <figure className="
      mt-8
      flex
      items-center
      gap-2
    ">
      <Image
        className={clsx(
          isPlaying ? 'animate-spin-slow' : ''
        )}
        onClick={onPlayClick}
        alt=""
        src={playIcon}
        width={32}
        height={32}
      />
      <figcaption className="text-base leading-5 font-serif">
        Слушать приветствие эксперта
      </figcaption>
      <audio className="hidden" ref={player} controls src="/hello.wav"></audio>
  </figure>  )
}

export default Hello
