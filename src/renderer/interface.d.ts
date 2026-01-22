export interface IFolderAPI {
  listFolders: () => Promise<string[]>,
}

declare global {
  interface Window {
    folderApi: IFolderAPI
  }
}
