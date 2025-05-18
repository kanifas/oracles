'use client'

import VoxImplant from 'voximplant-websdk';

import { useEffect } from 'react';

const sdk = VoxImplant.getInstance();

let widget: HTMLDivElement;

const voximplantStartCall = async ({ clientId, expertId }: {clientId: number, expertId: number}) => {
  widget.style.display = 'flex';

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
  console.log(call);
};

const VoximplantWidget = () => {
  useEffect(() => {
    widget = document.createElement('div');
    widget.style.cssText = `
      position: fixed;
      left: 0;
      top: 0;
      width: 100vw;
      height: 100vh;
      display: none;
      background: rgba(255,255,255,0.8);
    `;
    widget.innerHTML = `
      <div id="localvideo" style="border: 1px solid; height: 99%; width: 49%"></div>
      <div id="remotevideo" style="border: 1px solid; height: 99%; width: 49%"></div>
    `;
    const closeButton = document.createElement('div');
    closeButton.style.cssText = `
      text-decoration: underline; position: absolute; rigtht: 20px; top: 20px;
    `;
    closeButton.innerText = 'Закрыть';
    closeButton.addEventListener('click', () => {
      widget.style.display = 'none';
    });
    widget.appendChild(closeButton);
    document.body.appendChild(widget);

    async function init() {
      try {
        await sdk.init({
          node: VoxImplant.ConnectionNode.NODE_3,
          localVideoContainerId: "localvideo",
          remoteVideoContainerId: "remotevideo"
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
        } catch (e) {
          console.log("VoxImplant sdk login failure!", e);
        }
      } catch (e) {
        console.log("VoxImplant sdk init failure!", e);
      }
    }

    init();

    if ('voximplantStartCall' in window === false) {
      Object.defineProperty(window, "voximplantStartCall", {
        value: voximplantStartCall,
        writable: false,
      });
    }
  }, []);

  return null
}

export default VoximplantWidget
