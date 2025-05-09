'use client'

import VoxImplant from 'voximplant-websdk';

export const sdk = VoxImplant.getInstance();
const ACCOUNT_NODE = VoxImplant.ConnectionNode.NODE_3;

(async () => {
  try {
    await sdk.init({
      node: ACCOUNT_NODE
    });
    //console.log("VoxImplant sdk is ready!");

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
})()

export default VoxImplant