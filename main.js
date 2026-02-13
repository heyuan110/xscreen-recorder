'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { app, BrowserWindow, Menu, desktopCapturer, dialog, ipcMain, session } = require('electron');
const { version: APP_VERSION } = require('./package.json');
const APP_NAME = 'XScreenRecorder';
const APP_ICON_PNG = path.join(__dirname, 'build', 'icon.png');

function isAllowedPermission(permission) {
  return permission === 'media' || permission === 'display-capture' || permission === 'fullscreen';
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 960,
    minHeight: 700,
    title: APP_NAME,
    icon: APP_ICON_PNG,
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
  win.webContents.on('page-title-updated', (event) => {
    event.preventDefault();
    win.setTitle(APP_NAME);
  });

}

function installApplicationMenu() {
  const isMac = process.platform === 'darwin';
  const template = [
    ...(isMac ? [{
      label: APP_NAME,
      submenu: [
        { label: `About ${APP_NAME}`, click: () => app.showAboutPanel() },
        { type: 'separator' },
        { role: 'services' },
        { type: 'separator' },
        { role: 'hide' },
        { role: 'hideOthers' },
        { role: 'unhide' },
        { type: 'separator' },
        { label: `Quit ${APP_NAME}`, role: 'quit' }
      ]
    }] : []),
    { role: 'fileMenu' },
    { role: 'editMenu' },
    { role: 'viewMenu' },
    { role: 'windowMenu' },
    {
      role: 'help',
      submenu: [
        { label: `About ${APP_NAME}`, click: () => app.showAboutPanel() }
      ]
    }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

app.setName(APP_NAME);
app.name = APP_NAME;
app.setAboutPanelOptions({
  applicationName: APP_NAME,
  applicationVersion: APP_VERSION,
  version: APP_VERSION,
  iconPath: APP_ICON_PNG,
  copyright: 'Copyright (c) 2026 heyuan110.com'
});

app.whenReady().then(() => {
  app.setName(APP_NAME);
  app.name = APP_NAME;

  if (process.platform === 'darwin' && app.dock) {
    try {
      app.dock.setIcon(APP_ICON_PNG);
    } catch {}
  }

  installApplicationMenu();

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
