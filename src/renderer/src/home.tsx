import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Center,
  Container,
  Group,
  Loader,
  Text,
  Title,
} from "@mantine/core";

function Home(): React.JSX.Element {
  const [folders, setFolders] = useState([]);
  const listFolders = async () => {
    const list = await window.folderApi.listFolders();
    setFolders(list);
  };

  const [isDownloading, setIsDownloading] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);

  useEffect(() => {
    listFolders();
    window.folderApi.foldersUpdated(setFolders);
    window.folderApi.folderAdded(onFolderAdded);
    window.folderApi.folderStartedExtract(onFolderStartedExtract);
    window.folderApi.folderFinishedExtract(onFolderFinishedExtract);
  }, []);

  const onFolderAdded = () => {
    console.log("folderAdded");
    setIsDownloading(true);
  };
  const onFolderStartedExtract = () => {
    console.log("start extract");
    setIsDownloading(false);
    setIsExtracting(true);
  };
  const onFolderFinishedExtract = () => {
    console.log("finished extract");
    setIsExtracting(false);
  };

  const moveToFinalFolder = async (folder: string) => {
    const path = await window.folderApi.openFileDialog();
    await window.folderApi.moveFolder({ newPath: path, folder });
    listFolders();
  };

  return (
    <Container>
      <Center h="100vh">
        <Box>
          <Title order={3}>Folders</Title>
          {folders && folders.length === 0 && <Text>No folders yet</Text>}
          {isDownloading && (
            <Group>
              <Loader />
              <Text>Downloading file...</Text>
            </Group>
          )}
          {isExtracting && (
            <Group>
              <Loader />
              <Text>Extracting file...</Text>
            </Group>
          )}
          {folders &&
            folders.map((f) => (
              <Group gap="md" key={f}>
                <Text>{f}</Text>
                <Button variant={"filled"} onClick={() => moveToFinalFolder(f)}>
                  Move
                </Button>
              </Group>
            ))}
        </Box>
      </Center>
    </Container>
  );
}

export default Home;
