"use client"

import clsx from "clsx"
import { FC, useRef, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { ExpertService } from "@/shared/services"

interface IProps {
  title: string
  expertId: number
}

export const Hello:FC<IProps> = ({
  title,
  expertId,
}) => {
  const player = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const fetchVoice = async () => {
    try {
      const { data, status, statusText } = await ExpertService.getByIdVoice(expertId)
      // new File([response.data], `voice.mp3`, { type: response.headers['content-type'] || 'audio/mpeg' });
      if (status === 200) {
        console.log(data);
        if (data.size === 0) {
          return ''
        }
        return URL.createObjectURL(data)
      }
      throw new Error(`${status}: ${statusText}`)
    } catch (err) {
      return Promise.reject(err)
    }
  };

  const { data: media } = useQuery({
    queryKey: ['expertVoice'],
    queryFn: fetchVoice,
  });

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

  return media ? (
    <figure className="flex items-center gap-2">
      <div
        className={clsx({
          'expert-play-button': true,
          'pause': !isPlaying,
          'play': isPlaying,
        })}
        onClick={onPlayClick}
      >
        <div className="expert-play-button-icon-container">
          <span className="expert-play-button-icon expert-play-button-icon-before"/>
          <span className="expert-play-button-icon expert-play-button-icon-after"/>
        </div>
      </div>

      <figcaption className="text-base leading-5 font-sans font-semibold">
        {title}
      </figcaption>

      <audio className="hidden" ref={player} controls src={media} />
    </figure>
  ) : null
}

export default Hello
