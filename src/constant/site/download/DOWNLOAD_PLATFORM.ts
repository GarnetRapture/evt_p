import type { PlatformDownload } from '@evtp/type/site/download/PlatformDownload';

export const DOWNLOAD_PLATFORM: readonly PlatformDownload[] = [
  { id: 'windows', statusWithoutArchive: 'suspended', portProgress: false },
  { id: 'linux', statusWithoutArchive: 'suspended', portProgress: false },
  { id: 'macos', statusWithoutArchive: 'unsupported', portProgress: false },
];
