// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from "electron";
import { MoveFolderArgs } from "@/types/ipc";

const api = {
  listFolders: (): Promise<string[]> => ipcRenderer.invoke("folders:list"), // will call folders:list ipcMain.On
  openFileDialog: (): Promise<string> => ipcRenderer.invoke("openFileDialog"),
  moveFolder: (payload: MoveFolderArgs): Promise<boolean> =>
    ipcRenderer.invoke("moveFolder", payload),
  foldersUpdated: (callback: (folders: string[]) => void) => {
    // const handler = (_event: any, folders: string[]) => callback(folders);
    ipcRenderer.on("folders:updated", (_event: any, folders: string[]) =>
      callback(folders),
    );
  },
  folderAdded: (callback: () => void) => {
    ipcRenderer.on("folders:added", (_event: any) => callback());
  },
  folderStartedExtract: (callback: () => void) => {
    ipcRenderer.on("folders:startedExtract", (_event: any) => callback());
  },
  folderFinishedExtract: (callback: () => void) => {
    ipcRenderer.on("folders:finishedExtract", (_event: any) => callback());
  },
};

contextBridge.exposeInMainWorld("folderApi", api);
