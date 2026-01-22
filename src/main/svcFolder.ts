import { MoveFolderArgs } from "@/types/ipc";
import { BrowserWindow, dialog, ipcMain } from "electron";
import fs from "fs";
import path from "path";
import chokidar from "chokidar";
import { extractZip, waitForDownloadComplete } from "./fileUtils";

export class FolderService {
  mainWindow: BrowserWindow;
  watchedDir: string = "C:/Users/mbouchonnet/Downloads/dddd";

  constructor(window: BrowserWindow) {
    this.mainWindow = window;
  }

  registerIpcHandlers = () => {
    console.log("register ipc handlers");
    ipcMain.handle("folders:list", this.listFolders); // IpcMain handle = renderer asks for something so we handle it

    ipcMain.handle("openFileDialog", this.openFileDialog);
    ipcMain.handle("moveFolder", this.moveFolder);

    this.startWatcher();
  };

  private listFolders = async (): Promise<string[]> => {
    console.log("in list folder backend");
    try {
      console.log("in list folder backend inner try");
      const entries = await fs.promises.readdir(this.watchedDir, {
        withFileTypes: true,
      });
      return entries
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name);
    } catch (error) {
      console.error("Failed to read directory: ", error);
      return [];
    }
  };

  private moveFolder = async (
    _event: any,
    payload: MoveFolderArgs,
  ): Promise<boolean> => {
    const sourcePath = path.join(this.watchedDir, payload.folder);
    const destPath = payload.newPath + "/" + payload.folder;
    try {
      await fs.promises.rename(sourcePath, destPath);
    } catch (error) {
      console.error("failed to move folder: ", error);
      return false;
    }
    console.log(`Moved ${sourcePath} to ${destPath}`);
    return true;
  };

  private startWatcher = () => {
    const watcher = chokidar.watch(this.watchedDir, {
      ignored: (path, stats) => stats?.isFile() && !path.endsWith(".zip"),
      persistent: true,
      ignoreInitial: true,
      depth: 1,
    });

    watcher.on("add", async (path) => {
      console.log("zip added: " + path);
      this.mainWindow.webContents.send("folders:added");
      await waitForDownloadComplete(path);
      console.log("start extract");
      this.mainWindow.webContents.send("folders:startedExtract");
      await extractZip(path, this.watchedDir);
      console.log("finished extract");
      this.mainWindow.webContents.send("folders:finishedExtract");
      const folders: string[] = await this.listFolders();
      await fs.promises.unlink(path);
      this.mainWindow.webContents.send("folders:updated", folders);
    });
  };

  private openFileDialog = async () => {
    const { canceled, filePaths } = await dialog.showOpenDialog(
      this.mainWindow,
      { properties: ["openDirectory"] },
    );
    if (!canceled) {
      return filePaths[0];
    }
    return "";
  };
}
