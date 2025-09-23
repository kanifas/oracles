"use client"

import { useRef, useState } from "react"
import clsx from "clsx"
import { ExpertService } from "@/shared/services"
import { useQuery } from "@tanstack/react-query"

export const Hello = () => {
  const player = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const fetchVoice = async () => {
    try {
      const { data, status, statusText } = await ExpertService.getVoice()
      // new File([response.data], `voice.mp3`, { type: response.headers['content-type'] || 'audio/mpeg' });
      if (status === 200) {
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
          <span className="expert-play-button-icon expert-play-button-icon-before"></span>
          <span className="expert-play-button-icon expert-play-button-icon-after"></span>
        </div>
      </div>

      <figcaption className="text-base leading-5 font-sans">
        Слушать приветствие эксперта
      </figcaption>

      <audio className="hidden" ref={player} controls src={media} />
    </figure>
  ) : null
}

export default Hello
