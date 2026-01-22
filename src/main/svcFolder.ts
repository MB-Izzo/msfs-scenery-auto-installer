import { BrowserWindow, ipcMain } from "electron";
import fs from 'fs'

export class FolderService {
    mainWindow: BrowserWindow
    watchedDir: string = 'C:/Users/mbouchonnet/Downloads/dddd'

    constructor() {
        //this.mainWindow = window
    }

    listFolders = async (): Promise<string[]> => {
        console.log('in list folder backend')
        try {
            console.log('in list folder backend inner try')
            const entries = await fs.promises.readdir(this.watchedDir, { withFileTypes: true })
            return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name)
        } catch (error) {
            console.error('Failed to read directory: ', error)
            return []
        }
    }

    registerIpcHandlers = () => {
        console.log('register ipc handlers')
        ipcMain.handle('folders:list', this.listFolders) // IpcMain handle = renderer asks for something so we handle it
    }
}
