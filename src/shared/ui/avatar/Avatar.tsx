'use client';

import {CSSProperties, FC, useCallback} from "react";

import {useQuery} from "@tanstack/react-query";
import Image from "next/image";
import {AxiosResponse} from "axios";
import clsx from "clsx";
import {StaticImport} from "next/dist/shared/lib/get-img-props";

export type FetchAvatar = {
    (id: number): Promise<AxiosResponse<Blob | MediaSource>>;
    (id?: number): Promise<AxiosResponse<Blob | MediaSource>>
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
    const {fetch, queryParams, id} = fetchSetting
    const {alt, defaultImg, additionalImg} = imageSetting

    const fetchImg = useCallback(async () => {
        try {
            const {data, status, statusText} = await fetch(id);
            if (status === 200) {
                return URL.createObjectURL(data);
            }

            throw new Error(`${status}: ${statusText}`)

        } catch (err) {
            return Promise.reject(err)
        }
    }, [fetch, id])

    const {
        data: avatar,
    } = useQuery({
        queryFn: fetchImg,
        queryKey: ['oraclesImage'],
        ...queryParams,
    })

    return (
        <div className={clsx(className, 'overflow-hidden', 'relative')} style={style}>
            <Image
                src={(additionalImg as string) || (avatar as string) || defaultImg}
                alt={alt ?? 'image'}
                fill
                priority
                style={{
                    objectFit: 'cover'
                }}
                onClick={onClick}
            />
        </div>
    )
}

export default Avatar;