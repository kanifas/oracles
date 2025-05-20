'use client'

let sdk;
const widget = document.createElement('div');

widget.style.cssText = `
  position: fixed;
  display: none;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  display: none;
  background: rgba(0,0,0,0.9);
`;

// <div id="localvideo"></div>
widget.innerHTML = `
  <div
    id="remotevideo"
    style="
      position: absolute;
      display: flex;
      justify-content: center;
      top: 20px;
      bottom: 80px;
      width: 100%;
      left: 0;
      overflow: hidden;
      border-radius: 20px;
    "
  />
`;

const processTextElement = document.createElement('div');
processTextElement.style.cssText = `
  color: #fff;
  text-align: center;
  position: absolute;
  width: 360px;
  left: 50%;
  margin-left: -180px;
  top: 35%;
  display: none;
`;

const hangupButton = document.createElement('div');
hangupButton.style.cssText = `
  width: 50px;
  height: 50px;
  cursor: pointer;
  position: absolute;
  z-index: 1000;
  left: 50%;
  bottom: 20px;
  margin-left: -25px;
  background: url('/images/conference/hangup.png') no-repeat center center;
  background-size: 100% 100%;
`;

widget.appendChild(hangupButton);
widget.appendChild(processTextElement);
document.body.appendChild(widget);

const loadVoximplantSdk = async () => {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.onload = resolve
    script.onerror = reject
    script.src = '/scripts/voximplant/voximplant.min.js'
    document.body.appendChild(script);
  })
}

window.voximplantStartCall = async ({ clientId, expertId }) => {
  if (!window.VoxImplant) {
    console.log('START');
    await loadVoximplantSdk();
    sdk = VoxImplant.getInstance();
    await init();
    console.log('END');
  }

  widget.style.display = 'block';
  processTextElement.innerText = 'Подготовка';
  processTextElement.style.display = 'block';

  const callSettings = {
    number: '699122891',
    simulcast: true,
    video: {
      sendVideo: true,
      receiveVideo: true
    },
    customData: JSON.stringify({
      clientId,
      expertId,
    })
  };

  processTextElement.innerText = 'Подключение к сеансу';
  const call = sdk.callConference(callSettings);
  // Запуск/остановка отправки видео на вызов.
  // удаленный участник получит либо события конечной точки.RemoteMediaAdded,
  // либо EndpointEvents.Событие RemoteMediaRemoved, соответственно.
  // call.sendVideo(true)

  call.addEventListener(VoxImplant.CallEvents.Connected, (/*call, headers ???*/) => {
    console.log('[CALL_EVENT] Conneted');
    processTextElement.innerText = 'Пока никого нет. Ожидайте';
  });
  call.addEventListener(VoxImplant.CallEvents.Disconnected, () => {
    processTextElement.innerText = '';
    processTextElement.style.display = 'none';
    console.log('[CALL_EVENT] Disconnected');
  });
  call.addEventListener(VoxImplant.CallEvents.EndpointAdded, ({ call, endpoint }) => {
    console.log('[CALL_EVENT] EndpointAdded (id=)' + endpoint.id, call, endpoint);
    processTextElement.innerText = '';
    processTextElement.style.display = 'none';
    endpoint.addEventListener(VoxImplant.EndpointEvents.RemoteMediaAdded, ({ endpoint, mediaRenderer }) => {
      console.log('[ENDPOINT_EVENT] RemoteMediaAdded', endpoint);
      // const mediaRendererKind = mediaRenderer.kind.replace('sharing', 'video');
      mediaRenderer.render(document.getElementById('remotevideo'));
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
    endpoint.addEventListener(VoxImplant.EndpointEvents.RemoteMediaRemoved, () => {
      processTextElement.innerText = 'Собеседник отключился. Возможно вернется';
      processTextElement.style.display = 'block';
      console.log('[ENDPOINT_EVENT] RemoteMediaRemoved');
    });
    endpoint.addEventListener(VoxImplant.EndpointEvents.Removed, () => {
      processTextElement.innerText = 'Собеседник отключился. Возможно вернется';
      processTextElement.style.display = 'block';
      console.log('[ENDPOINT_EVENT] Removed');
    });
  });
  call.addEventListener(VoxImplant.CallEvents.EndpointRemoved, ({ call, endpoint }) => {
    // Когда покидает конфу или удален
    processTextElement.innerText = 'Собеседник отключился. Возможно вернется';
    processTextElement.style.display = 'block';
    console.log('[ENDPOINT_EVENT] EndpointRemoved', call, endpoint);
  });

  hangupButton.addEventListener('click', () => {
    console.log('HANGUP!!');
    processTextElement.innerText = '';
    processTextElement.style.display = 'none';
    call.hangup();
    setTimeout(() => widget.style.display = 'none', 3000);
  });
};

async function init() {
  try {
    await sdk.init({
      node: VoxImplant.ConnectionNode.NODE_3,
      // localVideoContainerId: "localvideo",
      remoteVideoContainerId: "remotevideo",
    });
    //console.log("VoxImplant sdk is ready!");
    //sdk.showLocalVideo(true);

    try {
      await sdk.connect();
      // console.log("Connected");
    } catch (e) {
      console.log("VoxImplant sdk vonnection failed!", e);
    }
    try {
      // await sdk.login("username@app.account.voximplant.com","password");
      await sdk.login("user1@oracles.dmitry.n3.voximplant.com", "&aZDDuF8");
      console.log("VoxImplant sdk logged in!");
      // sdk.setLoggerCallback((...args) => console.log(...args));
    } catch (e) {
      console.log("VoxImplant sdk login failure!", e);
    }
  } catch (e) {
    console.log("VoxImplant sdk init failure!", e);
  }
}
