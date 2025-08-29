const { contextBridge } = require('electron');

// 環境変数を安全にレンダラープロセスへ公開する
contextBridge.exposeInMainWorld('env', {
  apiUrl: process.env.API_BASE_URL
});
