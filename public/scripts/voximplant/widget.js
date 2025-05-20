'use client'

const sdk = VoxImplant.getInstance();
const widget = document.createElement('div');

widget.style.cssText = `
  position: fixed;
  display: none;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  display: none;
  background: rgba(0,0,0,0.8);
`;
widget.innerHTML = `
  <div id="localvideo" style="position: absolute; right: 20px; top: 20px; border: 1px solid #fff; height: 300px; width: 300px; z-index: 100"></div>
  <div id="remotevideo" style="border: solid #fff;"></div>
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
document.body.appendChild(widget);

window.voximplantStartCall = async ({ clientId, expertId }) => {
  widget.style.display = 'block';
  console.log(clientId, expertId);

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

  const call = sdk.callConference(callSettings);
  // Запуск/остановка отправки видео на вызов.
  // удаленный участник получит либо события конечной точки.RemoteMediaAdded,
  // либо EndpointEvents.Событие RemoteMediaRemoved, соответственно.
  // call.sendVideo(true)

  call.addEventListener(VoxImplant.CallEvents.Connected, (/*call, headers ???*/) => {
    console.log('[CALL_EVENT] Conneted');
  });
  call.addEventListener(VoxImplant.CallEvents.Disconnected, () => {
    console.log('[CALL_EVENT] Disconnected');
  });
  call.addEventListener(VoxImplant.CallEvents.EndpointAdded, ({ call, endpoint }) => {
    console.log('[CALL_EVENT] EndpointAdded (id=)' + endpoint.id, call, endpoint);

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
      console.log('[ENDPOINT_EVENT] RemoteMediaRemoved');
    });
    endpoint.addEventListener(VoxImplant.EndpointEvents.Removed, () => {
      console.log('[ENDPOINT_EVENT] Removed');
    });
  });
  call.addEventListener(VoxImplant.CallEvents.EndpointRemoved, ({ call, endpoint }) => {
    // Когда покидает конфу или удален
    console.log('[ENDPOINT_EVENT] EndpointRemoved', call, endpoint);
  });

  hangupButton.addEventListener('click', () => {
    console.log('HANGUP!!');
    call.hangup();
    setTimeout(() => widget.style.display = 'none', 3000);
  });
};

async function init() {
  try {
    await sdk.init({
      node: VoxImplant.ConnectionNode.NODE_3,
      localVideoContainerId: "localvideo",
      remoteVideoContainerId: "remotevideo",
    });
    //console.log("VoxImplant sdk is ready!");
    sdk.showLocalVideo(true);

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

init();
