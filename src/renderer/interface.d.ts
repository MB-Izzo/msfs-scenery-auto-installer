export interface IFolderAPI {
  listFolders: () => Promise<string[]>;
  openFileDialog: () => Promise<string>;
  moveFolder: (payload: MoveFolderArgs) => Promise<boolean>;
  foldersUpdated: (callback: (folders: string[]) => void) => void;
  folderAdded: (callback: () => void) => void;
  folderStartedExtract: (callback: () => void) => void;
  folderFinishedExtract: (callback: () => void) => void;
}

declare global {
  interface Window {
    folderApi: IFolderAPI;
  }
}
