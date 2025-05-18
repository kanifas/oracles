// 'use client'
// import VoxImplant from 'voximplant-websdk'
// import { useEffect } from "react";

// const sdk = VoxImplant.getInstance()
// const ACCOUNT_NODE = VoxImplant.ConnectionNode.NODE_3

// const login = async () => {
//   try {
//     await sdk.init({
//       node: ACCOUNT_NODE
//     });
//     console.log("SDK is ready!");

//     try {
//         await sdk.connect();
//         console.log("Connected");
//     } catch (e) {
//         console.log("Connection failed!", e);
//     }
//     try {
//       //await sdk.login("username@app.account.voximplant.com","password");
//         await sdk.login("user1@oracles.dmitry.n3.voximplant.com", "&aZDDuF8");
//         console.log("Logged in!");
//     } catch (e) {
//         console.log("Login failure!", e);
//     }
//   } catch (e) {
//     console.log("SDK init failure!", e);
//   }
// };

// export default function Test() {
//   useEffect(() => {
//     login()
//   }, [])

//   return null
// }