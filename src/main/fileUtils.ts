import fs from "fs";
import unzipper from "unzipper";

export const waitForDownloadComplete = (
  path: string,
  retries = 5,
  interval = 1000,
) => {
  return new Promise<void>((resolve, _) => {
    let lastSize = -1;
    let stableCount = 0;

    const checkSize = () => {
      fs.stat(path, (_, stats) => {
        if (stats.size === lastSize) {
          stableCount++;
        } else {
          stableCount = 0;
          lastSize = stats.size;
        }

        if (stableCount >= retries) {
          resolve();

          console.log(`${path} finished writing.`);
        } else {
          setTimeout(checkSize, interval);
        }
      });
    };

    checkSize();
  });
};

export const extractZip = async (
  path: string,
  outputPath: string,
): Promise<void> => {
  await fs
    .createReadStream(path)
    .pipe(unzipper.Extract({ path: outputPath }))
    .promise();

  console.log(`${path} extracted to ${outputPath}`);
};
