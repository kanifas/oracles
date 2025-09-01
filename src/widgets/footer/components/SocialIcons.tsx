'use client';

import Link from "next/link";
import {Icon} from "@/shared/ui";
import {useState} from "react";
import {EType} from "@/shared/ui/icon/Icon";

const IconComponent = ({type}: {type: string[]}) => {
    const [isHover, setIsHover] = useState(false);

    return (
        <Icon
            type={!isHover ? type[0] as EType : type[1] as EType}
            onMouseOver={() => setIsHover(true)}
            onMouseOut={() => setIsHover(false)}
        />
    )
}

export function SocialIcons() {

    return (
        <>
            <Link href="https://vk.com/oraclesru">
                <IconComponent
                    type={['iconVk', 'iconVkColored']}
                />
            </Link>
            <Link href="https://ok.ru/group/70000033315894">
                <IconComponent
                    type={['iconOk', 'iconOkColored']}
                />
            </Link>
            <Link href="https://dzen.ru/oraclesru?share_to=link">
                <IconComponent
                    type={['iconDzen', 'iconDzenColored']}
                />
            </Link>
            <Link href="https://t.me/oraclesru">
                <IconComponent
                    type={['iconTelegram', 'iconTelegramColored']}
                />
            </Link>
            <Link href="mailto:info@oracles.ru">
                <IconComponent
                    type={['iconMail', 'iconMailColored']}
                />
            </Link>
        </>
    )
}