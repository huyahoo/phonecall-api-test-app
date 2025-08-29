const { app, BrowserWindow } = require('electron');
const path = require('path');

// アプリがパッケージ化されているか（製品版か）どうかで.envファイルのパスを決定する
const envPath = app.isPackaged
  ? path.join(process.resourcesPath, '.env') // 製品版の場合：リソースディレクトリから読み込む
  : path.join(__dirname, '.env');             // 開発モードの場合：プロジェクトルートから読み込む

// 決定したパスから環境変数を読み込む
require('dotenv').config({ path: envPath });

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 750,
    webPreferences: {
      // preloadスクリプトをウィンドウにアタッチする
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  mainWindow.loadFile('index.html');
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    // macOSでDockアイコンがクリックされた時にウィンドウを再作成する
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// すべてのウィンドウが閉じられた時にアプリを終了するリスナー
app.on('window-all-closed', function () {
  // macOS（darwin）以外では、ウィンドウを閉じるとアプリが終了するのが一般的な挙動
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
