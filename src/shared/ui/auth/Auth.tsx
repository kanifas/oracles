'use client'

import Link from 'next/link'
import { InputPhone, Button, SmsCode } from '@/shared/ui'
import { useEffect, useRef, useState } from 'react'

enum EUserType {
  Client,
  Expert,
}

enum EStep {
  Phone,
  Code,
}

const Auth = () => {
  const [key, setKey] = useState(Math.random())
  const [userType, setUserType] = useState<EUserType>(EUserType.Client)
  const [step, setStep] = useState<EStep>(EStep.Phone)
  const [buttonDisabled, setButtonDisabled] = useState(true)
  const timerRef = useRef<number>()
  const [seconds, setSeconds] = useState(60)
  const [codeStepText, setCodeStepText] = useState('')

  useEffect(() => {
    //setCodeStepText(`Код отправлен. Повторная отправка возможна через ${seconds} секунд.`)
  }, [seconds])

  const toggleUserType = () => {
    if (userType === EUserType.Client) {
      setUserType(EUserType.Expert)
    } else {
      setUserType(EUserType.Client)
    }
    setKey(Math.random())
  }

  const onChangePhone = (value: string) => {
    if (value.length === 10) {
      setButtonDisabled(false)
    } else {
      setButtonDisabled(true)
    }
  }

  const onGetCodeClick = () => {
    setStep(EStep.Code)
    setButtonDisabled(true)
    window.clearInterval(timerRef.current)
    timerRef.current = window.setInterval(() => {
      setSeconds(seconds => {
        if (seconds-1 < 0) {
          window.clearInterval(timerRef.current)
          setButtonDisabled(false)
          return 60
        }
        return seconds-1
      })
    }, 1000)
  }

  return (
    <div className="bg-peach px-4 pt-4 pb-9">
      {step === EStep.Phone && (
        <>
          <div className="mb-2">Введите ваш номер телефона</div>
          <InputPhone
            key={key}
            focus
            onChange={onChangePhone}
          />
        </>
      )}

      {step === EStep.Code && (
        <>
          <div className="mb-2">Введите код из СМС-сообщения</div>
          <SmsCode onComplete={code => console.log(code)} />
        </>
      )}

      <Button
        className="mt-4 mb-8"
        disabled={buttonDisabled}
        onClick={onGetCodeClick}
      >
        {step === EStep.Phone ? 'Получить код в СМС' : 'Запросить код снова'}
      </Button>

      <div className="text-[#858493] text-sm leading-[16px] mb-7 text-center">
        {step === EStep.Phone && userType === EUserType.Client && (
          <>
            Создавая аккаунт, вы полностью соглашаетесь с{' '}
            <Link href="/terms_of_use" className="font-bold" target="_blank">
              Условиями
            </Link> и{' '}
            <Link href="/privacy_policy" className="font-bold" target='_blank'>
              Политикой конфиденциальности
            </Link> сервиса Oracles.ru
          </>
        )}

        {step === EStep.Phone && userType === EUserType.Expert && (
          <>
            Для регистрации в качестве эксперта напишите нам на почту{' '}
            <Link href=" mailto:info@oracles.ru" className="font-bold" target="_blank">
              info@oracles.ru
            </Link>
          </>
        )}

        {step === EStep.Code && codeStepText}
      </div>

      {step === EStep.Phone && (
        <div
          className="text-sienna cursor-pointer text-center font-semibold"
          onClick={toggleUserType}
        >
          {userType === EUserType.Client ? 'Войти как эксперт' : 'Войти как пользователь сервиса'}
        </div>
      )}
    </div>
  )
}

export default Auth
