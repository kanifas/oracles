'use client'

import axios, { AxiosError } from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { InputPhone, Button, SmsCode } from '@/shared/ui'
import { useRef, useState, KeyboardEvent, useCallback, FC } from 'react'

enum EUserType {
  Client = 'client',
  Expert = 'expert',
}

enum EStep {
  Phone,
  Code,
}

interface IProps {
  onComplete: () => void
}

const Auth:FC<IProps> = ({
  onComplete = () => {}
}) => {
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

  const onGetCodeClick = async () => {
    if (buttonDisabled) {
      return
    }

    window.clearInterval(timerRef.current)

    setStep(EStep.Code)
    setButtonDisabled(true)
    setHelpText(null)
    setErrorText(null)
    setIsCodeComplete(false)

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/login`, { phone },
        {
          // headers: { withCredentials: true },
          withCredentials: true,
        }
      )
      if (!response.data.success) {
        throw new Error('Ошибка')
      }
      /********** TEMP **********/
      const getCodeResult = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/get-code`, { phone },
        {
          // headers: { withCredentials: true },
          withCredentials: true,
        }
      )
      console.log(getCodeResult);
      /********** /TEMP **********/
      
      //const { message } = response.data
      setHelpText(getCodeResult.data)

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
    } catch (error) {
      const e = error as AxiosError
      setErrorText(e.message)
      setHelpText(null)
      setButtonDisabled(false)
      setIsCodeComplete(false)
    }
  }

  const onSmsCodeComplete = useCallback(async (code: string) => {
    setIsCodeComplete(true)
    try {
      const loginResult = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/login`, { phone, code },
        {
          // headers: { withCredentials: true },
          withCredentials: true,
        }
      )
      console.log(loginResult);
      const {
        data,
        status,
      } = loginResult

      if (status === 200 && data.success) {
        router.push('/account')
        onComplete()
      }
    } catch (error) {
      const e = error as AxiosError
      setErrorText(e.message);
    } finally {
      setHelpText(null)
      setIsCodeComplete(false)
      setButtonDisabled(false)
      setSmsCodeKey(Math.random())
    }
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
