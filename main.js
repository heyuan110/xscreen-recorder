'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { app, BrowserWindow, desktopCapturer, dialog, ipcMain, session } = require('electron');

function isAllowedPermission(permission) {
  return permission === 'media' || permission === 'display-capture' || permission === 'fullscreen';
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 960,
    minHeight: 700,
    title: 'Screen Recorder',
    backgroundColor: '#020617',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  win.loadFile(path.join(__dirname, 'app', 'index.html'));

}

app.whenReady().then(() => {
  session.defaultSession.setPermissionCheckHandler((_webContents, permission) => {
    return isAllowedPermission(permission);
  });

  session.defaultSession.setPermissionRequestHandler((_, permission, callback) => {
    callback(isAllowedPermission(permission));
  });

  session.defaultSession.setDisplayMediaRequestHandler(async (_request, callback) => {
    try {
      const sources = await desktopCapturer.getSources({ types: ['screen', 'window'] });
      callback({ video: sources[0], audio: 'loopback' });
    } catch {
      callback({});
    }
  }, { useSystemPicker: true });

  ipcMain.handle('save-recording', async (_event, payload) => {
    const buffer = Buffer.from(payload.buffer);
    const suggestedName = payload.name || `screen-recording-${Date.now()}.webm`;

    const saveResult = await dialog.showSaveDialog({
      title: '保存录屏文件',
      defaultPath: suggestedName,
      filters: [
        { name: 'Video', extensions: ['mp4', 'webm'] }
      ]
    });

    if (saveResult.canceled || !saveResult.filePath) {
      return { canceled: true };
    }

    await fs.writeFile(saveResult.filePath, buffer);
    return { canceled: false, filePath: saveResult.filePath };
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
