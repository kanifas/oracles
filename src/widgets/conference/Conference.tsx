/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
"use client"

import clsx from 'clsx';
import { useRouter } from 'next/navigation';
import { FC, useEffect, useRef, useState, memo } from 'react';
import { Icon } from '@/shared/ui';
import { IClient, IExpert } from '@/shared/types';

import dayjs from 'dayjs';
import durationPlugin from 'dayjs/plugin/duration';
dayjs.extend(durationPlugin)


declare global {
  interface Window {
    VoxImplant?: unknown;
  }
}

let sdk;
let call;
let isSdkInited = false;
// let isRemoteRenderedOnce = false;


const initSDK = async () => {
  if (isSdkInited) {
    return
  }
  sdk = window.VoxImplant.getInstance();
  try {
    await sdk.init({
      node: window.VoxImplant.ConnectionNode.NODE_3,
      localVideoContainerId: "localvideo",
      remoteVideoContainerId: "remotevideo",
    });
    console.log("VoxImplant sdk is ready!");
    sdk.showLocalVideo(true);

    try {
      await sdk.connect();
      console.log("Connected");
    } catch (e) {
      console.log('VoxImplant sdk vonnection failed!', e);
      return Promise.reject('VoxImplant sdk vonnection failed!');
    }
    try {
      // await sdk.login("username@app.account.voximplant.com","password");
      //await sdk.login('user1@oracles.dmitry.n3.voximplant.com', '&aZDDuF8');
      await sdk.login('owner@conference.oracles.n3.voximplant.com', 'u8]i1E0Z');
      console.log('VoxImplant sdk logged in!');
      // sdk.setLoggerCallback((...args) => console.log(...args));
      isSdkInited = true;
    } catch (e) {
      console.log('VoxImplant sdk login failure!', e);
      return Promise.reject('VoxImplant sdk login failure!');
    }
  } catch (e) {
    console.log("VoxImplant sdk init failure!", e);
    return Promise.reject('VoxImplant sdk init failure!');
  }
}

interface IProps {
  id: string,
  role: string | null,
  remoteUsername: string,
  client: IClient | undefined
  expert: IExpert | undefined
}

enum EStage {
  preparing,
  dialog,
}

let audioStream: MediaStream;
let videoStream: MediaStream;

const Conference: FC<IProps> = ({ id, role, remoteUsername, /*client,  expert*/ }) => {
  const router = useRouter();
  const [stage, setStage] = useState(EStage.preparing);
  const [comment, setComment] = useState<string>('');
  const [isPhoneAvailable, setIsPhoneAvailable] = useState<boolean | undefined>(undefined);
  const [isCameraAvailable, setIsCameraAvailable] = useState<boolean | undefined>(undefined);
  const [isPhoneOff, setIsPhoneOff] = useState<boolean>(false);
  const [isCameraOff, setIsCameraOff] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isRemoteMediaRemoved, setIsRemoteMediaRemoved] = useState(false);
  const [timeText, setTimeText] = useState('');
  const videoWrapperElement = useRef<HTMLDivElement>(null);
  const prepareVideoElement = useRef<HTMLVideoElement>(null);
  const isOnceMounted = useRef(false);

  const onClosePrepareWindow = () => {
    router.back();
  }

  const onCallConnected = (/*call, headers ???*/) => {
    //setComment('Пока никого нет. Ожидайте');
    console.log('[CALL_EVENT] Conneted');
  };

  const onCallDisconnected = () => {
    //setComment('Эксперт ещё не подключился. Ожидайте');
    console.log('[CALL_EVENT] Disconnected');
  };

  const onCallEndpointAdded = ({ call, endpoint }) => {
    console.log('[CALL_EVENT] EndpointAdded (id=)', endpoint, call);

    endpoint.addEventListener(window.VoxImplant.EndpointEvents.RemoteMediaAdded, ({ endpoint, mediaRenderer }) => {
      setIsRemoteMediaRemoved(false);
      // const mediaRendererKind = mediaRenderer.kind.replace('sharing', 'video');
      console.log('[ENDPOINT_EVENT] RemoteMediaAdded. РЕНДЕРИМ', endpoint);
      mediaRenderer.requestVideoSize(1920, 1080);
      mediaRenderer.render(document.getElementById('remotevideo'));
      isRemoteRenderedOnce = true;

      // mediaRenderer.element.addEventListener('click', (event) => {
      //   if (event.ctrlKey || event.altKey) {
      //     if (event.shiftKey) {
      //       // Requests the specified video size for the video stream
      //       // The stream resolution may be changed to the closest to the specified width and height
      //       mediaRenderer.requestVideoSize(1920, 1080);
      //     } else {
      //       if (
      //         mediaRenderer.videoSize &&
      //         mediaRenderer.videoSize.width &&
      //         mediaRenderer.videoSize.height
      //       ) {
      //         // request to the server to reduce the size of the received video stream size, which will cause simulcast layer to switch to the closest to the specified values
      //         mediaRenderer.requestVideoSize(
      //           mediaRenderer.videoSize.width / 2,
      //           mediaRenderer.videoSize.height / 2
      //         );
      //       } else {
      //         mediaRenderer.requestVideoSize(1920, 1080);
      //       }
      //     }
      //   } else {
      //     if (mediaRenderer.enabled) {
      //       // enable/disable video stream reception from remote participants
      //       mediaRenderer.disable();
      //     } else {
      //       mediaRenderer.enable();
      //     }
      //   }
      // });
    });

    endpoint.addEventListener(window.VoxImplant.EndpointEvents.RemoteMediaRemoved, () => {
      // setComment('Собеседник отключился. Возможно вернется');
      console.log('[ENDPOINT_EVENT] RemoteMediaRemoved');
      setIsRemoteMediaRemoved(true);
    });
  };

  const onCallEndpointRemoved = ({ call, endpoint }: { call: unknown, endpoint: unknown }) => {
    setComment('Собеседник отключился. Возможно вернется');
    console.log('[CALL_EVENT] EndpointRemoved', call, endpoint);
  };

  useEffect(() => {
    if (!isOnceMounted.current) {
      isOnceMounted.current = true;
      // Не ждём инициализацию
      initSDK();

      // Проверяем доступность микрофона и камеры
      navigator.mediaDevices.getUserMedia({ audio: true })
      .then(stream => {
        audioStream = stream;
        setIsPhoneAvailable(true);
        /*
        active: true
        id: "d6212715-50c8-4184-bc4f-98cad564eff4"
        onactive:null
        onaddtrack:null
        oninactive:null
        onremovetrack:null
        */
      })
      .catch(function(/*err*/) {
        setIsPhoneAvailable(false);
      });

      // navigator.mediaDevices.getUserMedia({ width: 1280, height: 720 })
      navigator.mediaDevices.getUserMedia({
        video: {
          width: { min: 1280, ideal: 1920, max: 3840 },
          height: { min: 720, ideal: 1080, max: 2160 },
          //frameRate: { ideal: 10, max: 15 }
          //facingMode: "user" | "environment"
        }
      })
      .then(stream => {
        setIsCameraAvailable(true);
        videoStream = stream;
        if (prepareVideoElement.current) {
          prepareVideoElement.current.srcObject = stream;
          return prepareVideoElement.current.play();
        }
      }).catch(function(err) {
        console.log(err);
        setIsCameraAvailable(false);
        setComment('Камера недоступна. Пожалуйста, дайте разрешение на доступ к камере в настройках устройства. И перезагрузите страницу');
      });
    }
  }, []);

  const startup = () => {
    if (!isSdkInited) {
      alert('Приложение ещё не инициализировалось.\nПодождите и попробуйте Попробуйте позже.');
      return
    }

    setStage(EStage.dialog);

    const callSettings = {
      number: '699122891',
      simulcast: true,
      video: {
        sendVideo: true,
        receiveVideo: true
      },
      customData: JSON.stringify({ id, role })
    };

    call = sdk.callConference(callSettings);

    call.addEventListener(window.VoxImplant.CallEvents.Connected, onCallConnected);
    call.addEventListener(window.VoxImplant.CallEvents.Disconnected, onCallDisconnected);
    call.addEventListener(window.VoxImplant.CallEvents.EndpointAdded, onCallEndpointAdded);
    call.addEventListener(window.VoxImplant.CallEvents.EndpointRemoved, onCallEndpointRemoved);
    call.addEventListener(window.VoxImplant.CallEvents.MessageReceived, (event) => {
      console.log('Получено сообщение', event.text);
      try {
        const json = JSON.parse(event.text);
        if (json.progress) {
          const timeText = dayjs.duration(json.progress).format(json.progress < 3600000 ? 'mm:ss' : 'HH:mm:ss');
          setTimeText(timeText);
        }
      } catch {
        // noope
      }
    });
  }

  const togglePhone = async () => {
    if (!isPhoneOff) {
      audioStream.getAudioTracks().forEach(track => track.stop());
      setIsPhoneOff(true);
    } else {
      audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setIsPhoneOff(false);
    }
  };

  const toggleCamera = async () => {
    if (!isCameraOff) { /* Камера включена. Выключаем */
      if (stage === EStage.preparing) {
        videoStream.getVideoTracks().forEach(track => track.stop());
        if (prepareVideoElement.current) {
          prepareVideoElement.current.srcObject = null;
        }
      }
      if (stage === EStage.dialog) {
        call.sendVideo(false);
        sdk.showLocalVideo(false);
      }
      setIsCameraOff(true);
    } else {/* Камера выключенаю Включаем */
      if (stage === EStage.preparing) {
        videoStream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { min: 1280, ideal: 1920, max: 3840 },
            height: { min: 720, ideal: 1080, max: 2160 }
          }
        });
        if (prepareVideoElement.current) {
          prepareVideoElement.current.srcObject = videoStream;
          await prepareVideoElement.current.play();
        }
      }
      if (stage === EStage.dialog) {
        call.sendVideo(true);
        sdk.showLocalVideo(true);
      }
      setIsCameraOff(false);
    }
  };

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      videoWrapperElement.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  const hangup =() => {
    call.hangup();
    setComment('');
    setTimeText('');
    setStage(EStage.preparing);
  };

  return (
    <div className="
      fixed
      z-50
      left-0
      top-0
      w-full
      h-full
      md:static
      md:w-auto
      md:h-auto
      md:pb-[176px]
    ">
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 790px) {
          html, body {
            overflow: hidden;
          }
          footer {
            display: none;
          }
        }
      `}}/>

      <h1 className="hidden md:block text-[15px] leading-none font-sans mb-2 text-[#858493]">
        {stage === EStage.preparing && 'Подготовка к звонку'}
        {stage === EStage.dialog && 'Видеочат'}
      </h1>

      <h2 className="hidden md:block text-[28px] leading-none font-serif mb-5">
        {stage === EStage.preparing && 'Проверка камеры и микрофона'}
        {stage === EStage.dialog && remoteUsername}
      </h2>

      <div
        ref={videoWrapperElement}
        className={clsx(
          'session-video-wrapper',
          stage ===EStage.preparing && 'stage-preparing',
          stage ===EStage.dialog && 'stage-dialog',
        )}
      >
        {stage === EStage.dialog && (
          <div className="hidden md:flex items-center absolute left-[50px] top-[50px] h-[50px] bg-[#68676766] px-4 font-serif text-[#FCF9F7] text-lg leading-none z-20 rounded-[25px]">
            {remoteUsername}
          </div>
        )}

        <div id="remotevideo">
          {isRemoteMediaRemoved && (
            <Icon
              style={{ position:'absolute', left:'50%', top:'50%', transform: 'translate(-50%,-50%)' }}
              type='conferenceAvatar'
              color="#8993a4"
            />
          )}
        </div>

        <div id="localvideo">
          {isCameraOff && (
            <div className="top-0 absolute w-full h-full flex justify-center items-center">
              <Icon
                size={100}
                style={{ position:'absolute', left:'50%', top:'50%', transform: 'translate(-50%,-50%)' }}
                type='conferenceAvatar' color="#8993a4"
              />
              {/* rgb(109 83 144) */}
            </div>
          )}
        </div>

        {/* Этап подготовки, проверки звука и камеры */}
        {stage === EStage.preparing && (
          <div id="preparevideo" className="text-sm">
            <video ref={prepareVideoElement} />

            {!comment && isPhoneAvailable === undefined && isCameraAvailable === undefined && (
              <div className="top-0 absolute w-full h-full flex justify-center items-center">
                <Icon type="spiner" />
              </div>
            )}

            {comment && (
              <div className="top-0 absolute w-full h-full flex justify-center items-center">
                <div className="py-6 px-20 bg-[#68676766] text-[#FCF9F7] max-w-[460px] text-center rounded-[10px]">
                  {comment}
                </div>
              </div>
            )}

            {/*
              Доступность и включено/выключено - разные понятия
              Доступно - это подключены технически
              Включить/выключить - это временное желание пользователя отправлять звук/видео или нет
              isPhoneAvailable и isCameraAvailable undefined тогда, когда мы ещё не определили доступность
              Затем true/false
            */}
            {/*
              Нижняя панель с кнопками управления + сдесь же автврка-анонимуса (когда юзер отключил видеопередачу)
            */}
            {(isPhoneAvailable !== undefined || isCameraAvailable !== undefined) && (
              <>
                <div className="absolute bottom-4 md:bottom-[30px] left-0 right-0 flex justify-center items-center gap-4 z-50">
                  {isPhoneAvailable === false && (
                    <div className="
                      fixed
                      top-4
                      left-4
                      md:static
                      bg-white
                      rounded-[25px]
                      h-[50px]
                      gap-[6px]
                      px-4
                      inline-flex
                      items-center
                    ">
                      <Icon type="phone" color="#EF222F" />
                      <div className="text-[#EF222F]">Нет доступа к микрофону</div>
                    </div>
                  )}
                  {/* Если микрофон/камера доступны, то даем возможность включить/выключить */}
                  {isPhoneAvailable === true && (
                    <Icon
                      type={isPhoneOff ? 'phoneOff' : 'phone'}
                      round
                      color={isPhoneOff ? '#EF222F' : '#6D974C'}
                      onClick={togglePhone}
                    />
                  )}
                  {isCameraAvailable === true && (
                    <Icon
                      type={isCameraOff ? 'cameraOff' : 'cameraOff'}
                      round
                      color={isCameraOff ? '#EF222F' : '#6D974C'}
                      onClick={toggleCamera}
                    />
                  )}
                  {/* Если хотябы микрофон доступен, то можно подключаться */}
                  {isPhoneAvailable === true && (
                    <div
                      className="rounded-[25px] inline-flex h-[50px] bg-[#6D5390] text-[#FCF9F7] px-[26px] items-center cursor-pointer"
                      onClick={startup}
                    >
                      {isCameraAvailable ? 'Начать видеозвонок' : 'Начать видеозвонок без камеры'}
                    </div>
                  )}
                </div>
                {/*
                  Когда доступ к камере есть и пользователь нажал не показывать себя
                  Показываем аватарку "аноним"
                */}
                {isCameraAvailable === true && isCameraOff && (
                  <div className="top-0 absolute w-full h-full flex justify-center items-center">
                    <Icon type='conferenceAvatar' color="#8993a4"/>
                    {/* rgb(109 83 144) */}
                  </div>
                )}
              </>
            )}

            {/* Закрыть - вернуться на ту страницу, откуда пришли */}
            <Icon className="session-video-preparing-close-button" onClick={onClosePrepareWindow} type="cross" round background="#68676766" />
          </div>
        )}

        {stage === EStage.dialog && (
          <div className="absolute bottom-4 md:bottom-[30px] left-0 right-0 flex justify-center items-center gap-4">
            {isPhoneAvailable && (
              <Icon
                type={isPhoneOff ? 'phoneOff' : 'phone'}
                round
                color={isPhoneOff ? '#EF222F' : '#FCF9F7'}
                background={isPhoneOff ? '#FCF9F7' : '#68676766'}
                onClick={togglePhone}
              />
            )}
            {timeText && (
              <div className="flex items-center md:hidden text-lg font-serif text-[#FCF9F7] h-[50px] bg-[#68676766] rounded-[50px] px-[36px]">
                {timeText}
              </div>
            )}
            {isCameraAvailable && (
              <Icon
                type={isCameraOff ? 'cameraOff' : 'cameraOff'}
                round
                color={isCameraOff ? '#EF222F' : '#FCF9F7'}
                background={isCameraOff ? '#FCF9F7' : '#68676766'}
                onClick={toggleCamera}
              />
            )}
            {timeText && (
              <div className="hidden md:flex items-center text-lg font-serif text-[#FCF9F7] h-[50px] bg-[#68676766] rounded-[50px] px-[36px]">
                {timeText}
              </div>
            )}
            <div className="hidden md:block">
              <Icon
                round
                type={isFullscreen ? 'minscreen' : 'fullscreen'}
                onClick={toggleFullscreen}
                background="#68676766"
              />
            </div>
            <div className="fixed right-4 top-4 md:static">
              <Icon
                type="hangup"
                round
                background="#EF222F"
                onClick={hangup}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default memo(Conference)