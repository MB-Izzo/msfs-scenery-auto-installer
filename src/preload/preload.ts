// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from "electron";

const api = {
        listFolders: (): Promise<string[]> => ipcRenderer.invoke('folders:list'), // will call folders:list ipcMain.On
}

contextBridge.exposeInMainWorld('folderApi', api)
