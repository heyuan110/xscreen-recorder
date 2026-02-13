'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  saveRecording: (buffer, name) => ipcRenderer.invoke('save-recording', { buffer, name })
});
