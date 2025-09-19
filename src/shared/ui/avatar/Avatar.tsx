'use client';

import clsx from "clsx";
import Image from "next/image";
import {AxiosResponse} from "axios";
import {CSSProperties, FC, useCallback} from "react";
import {useQuery} from "@tanstack/react-query";
import {StaticImport} from "next/dist/shared/lib/get-img-props";

export type FetchAvatar = {
  (id: number): Promise<AxiosResponse<Blob>>;
  (id?: number): Promise<AxiosResponse<Blob>>
}

type ImageSettings = {
  defaultImg: string | StaticImport;
  alt?: string;
  additionalImg?: string | StaticImport | ArrayBuffer | null;
}

type FetchSettings = {
  fetch: FetchAvatar,
  queryParams: Record<string, unknown>,
  id?: number,
}

interface IProps {
  imageSetting: ImageSettings,
  fetchSetting: FetchSettings
  style?: CSSProperties;
  className?: string,
  onClick?: () => void,
}

const Avatar: FC<IProps> = ({className, style, onClick, imageSetting, fetchSetting}) => {
  const { fetch, queryParams, id } = fetchSetting
  const { alt, defaultImg, additionalImg } = imageSetting

  const fetchImg = useCallback(async () => {
    try {
      const {data, status, statusText} = await fetch(id);
      if (status === 200) {
        if (data.size === 0) {
          return defaultImg
        }
        return URL.createObjectURL(data);
      }
      throw new Error(`${status}: ${statusText}`)

    } catch (err) {
      return Promise.reject(err)
    }
  }, [fetch, id, defaultImg])

  const {
    data: avatar,
  } = useQuery({
    queryFn: fetchImg,
    queryKey: ['avatarImage'],
    ...queryParams,
  });

  return (
    <div className={clsx(className, 'overflow-hidden', 'relative')} style={style}>
      <Image
        src={(additionalImg as string) || (avatar as string) || defaultImg}
        alt={alt ?? 'image'}
        fill
        priority
        style={{objectFit: 'cover'}}
        onClick={onClick}
      />
    </div>
  )
}

export default Avatar;