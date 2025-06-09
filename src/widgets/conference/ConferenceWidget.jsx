'use client'

import React, { useEffect, memo } from 'react';

let sdk;
const widget = document.createElement('div');
widget.classList.add('conference-widget');

const openWidget = () => {
  widget.classList.add('conference-widget_opened');
}

const closeWidget = () => {
  widget.classList.remove('conference-widget_opened');
}

export const joinToConference = () => {

}

async function init() {
  try {
    await sdk.init({
      node: VoxImplant.ConnectionNode.NODE_3,
      // localVideoContainerId: "localvideo",
      remoteVideoContainerId: "remotevideo",
    });
    console.log("VoxImplant sdk is ready!");
    //sdk.showLocalVideo(true);

    try {
      await sdk.connect();
      console.log("Connected");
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

const ConferenceWidget = () => {
  useEffect(() => {

  }, [])

  return (
    <div className="conference-widget">
      <div id="localvideo" />
      <div id="remotevideo" />
    </div>
  )
}

export default memo(ConferenceWidget)