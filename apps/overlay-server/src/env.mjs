import { existsSync, readFileSync } from 'node:fs';

const ENV_FILES = [
  new URL('../../../.env', import.meta.url),
  new URL('../.env', import.meta.url),
];

function parseEnvLine(line) {
  const trimmedLine = line.trim();

  if (!trimmedLine || trimmedLine.startsWith('#')) {
    return null;
  }

  const separatorIndex = trimmedLine.indexOf('=');

  if (separatorIndex === -1) {
    return null;
  }

  const key = trimmedLine.slice(0, separatorIndex).trim();
  let value = trimmedLine.slice(separatorIndex + 1).trim();

  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1);
  }

  return key ? [key, value] : null;
}

export function loadLocalEnv() {
  for (const envFile of ENV_FILES) {
    if (!existsSync(envFile)) {
      continue;
    }

    const file = readFileSync(envFile, 'utf8');

    for (const line of file.split(/\r?\n/)) {
      const parsedLine = parseEnvLine(line);

      if (!parsedLine) {
        continue;
      }

      const [key, value] = parsedLine;
      process.env[key] ??= value;
    }
  }
}

loadLocalEnv();

export const serverConfig = {
  host: process.env.OVERLAY_SOCKET_HOST ?? '127.0.0.1',
  port: Number.parseInt(process.env.OVERLAY_SOCKET_PORT ?? '5174', 10),
  clientOrigins: (
    process.env.OVERLAY_CLIENT_ORIGINS ??
    process.env.OVERLAY_CLIENT_ORIGIN ??
    'http://localhost:5173,http://127.0.0.1:5173'
  )
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  updateToken: process.env.OVERLAY_UPDATE_TOKEN ?? '',
  providers: {
    youtubeApiKey: process.env.YOUTUBE_API_KEY ?? '',
    youtubeChannelId: process.env.YOUTUBE_CHANNEL_ID ?? '',
    youtubeLiveChatId: process.env.YOUTUBE_LIVE_CHAT_ID ?? '',
    streamlabsSocketToken: process.env.STREAMLABS_SOCKET_TOKEN ?? '',
    streamElementsJwt: process.env.STREAMELEMENTS_JWT ?? '',
  },
};
