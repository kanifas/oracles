'use client'

import axios from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { InputPhone, Button, SmsCode } from '@/shared/ui'
import { useRef, useState, KeyboardEvent, useCallback } from 'react'

enum EUserType {
  Client = 'client',
  Expert = 'expert',
}

enum EStep {
  Phone,
  Code,
}

const Auth = () => {
  const RESEND_CODE_SECONDS = 60
  const [key, setKey] = useState(Math.random())
  const [userType, setUserType] = useState<EUserType>(EUserType.Client)
  const [step, setStep] = useState<EStep>(EStep.Phone)
  const [buttonDisabled, setButtonDisabled] = useState(true)
  const timerRef = useRef<number>(0)
  const [, setSeconds] = useState(RESEND_CODE_SECONDS)
  const [codeStepText, setCodeStepText] = useState('')
  const [isCodeComplete, setIsCodeComplete] = useState(false)
  const [helpText, setHelpText] = useState<string | null>(null)
  const [errorText, setErrorText] = useState<string | null>(null)
  const [phone, setPhone] = useState('')
  const [smsCodeKey, setSmsCodeKey] = useState(1)

  const router = useRouter()

  const toggleUserType = () => {
    if (userType === EUserType.Client) {
      setUserType(EUserType.Expert)
    } else {
      setUserType(EUserType.Client)
    }
    setKey(Math.random())
  }

  const onChangePhone = (value: string) => {
    setPhone(value)
    if (value.length === 10) {
      setButtonDisabled(false)
    } else {
      setButtonDisabled(true)
    }
  }

  const onGetCodeClick = () => {
    if (buttonDisabled) {
      return
    }

    setStep(EStep.Code)
    setButtonDisabled(true)
    setHelpText(null)
    setErrorText(null)
    setIsCodeComplete(false)

    axios.post(`http://localhost:5000/api/login`, {
      phone,
      role: userType
    })
    .then(function (response) {
      const { message } = response.data
      setHelpText(message)
    })
    .catch(function (error) {
      setErrorText(error.response.data.message);
      setButtonDisabled(false)
      setHelpText(null)
      setIsCodeComplete(false)
    });

    window.clearInterval(timerRef.current)
    timerRef.current = window.setInterval(() => {
      setSeconds(seconds => {
        if (seconds-1 < 0) {
          window.clearInterval(timerRef.current)
          setCodeStepText(`Запросите повторную отправку кода, если до текущего момента не получили СМС.`)
          setButtonDisabled(false)
          setSmsCodeKey(Math.random())
          setIsCodeComplete(false)
          setHelpText(null)
          return RESEND_CODE_SECONDS
        }
        setCodeStepText(`Код отправлен. Повторная отправка возможна через ${seconds-1} секунд.`)
        return seconds-1
      })
    }, 1000)
  }

  const onSmsCodeComplete = useCallback((code: string) => {
    setIsCodeComplete(true)
    axios.post('http://localhost:5000/api/login', {
      phone,
      code,
      role: userType
    })
    .then(function (response) {
      const {
        data,
        status,
      } = response

      if (status === 200 && data.user) {
        router.push(`/lk/${data.user.id}`)
      }
      // data
      //   accessToken
      //   refreshToken
      //   user
      //     id
      //     phone
      //     role

      // status 200
      setHelpText(null)
    })
    .catch(function (error) {
      setErrorText(error.response.data.message);
      setButtonDisabled(false)
      setHelpText(null)
      setIsCodeComplete(false)
      setSmsCodeKey(Math.random())
    })
  }, [phone, userType])

  const onKeyDownPhone = (event: KeyboardEvent) => {
    if (event.code === 'Enter' && !buttonDisabled) {
      onGetCodeClick()
    }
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
            onKeyDown={onKeyDownPhone}
          />
        </>
      )}

      {step === EStep.Code && (
        <>
          <div className="mb-2">Введите код из СМС-сообщения</div>
          <SmsCode key={smsCodeKey} disabled={isCodeComplete} onComplete={onSmsCodeComplete} />
          {helpText && <div className='mt-2'>{helpText}</div>}
        </>
      )}

      {errorText && (
        <>
          <div className="text-red-500 mt-2">{errorText}</div>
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
