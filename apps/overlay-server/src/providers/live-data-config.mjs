import { serverConfig } from '../env.mjs';

export function getConfiguredProviders() {
  return {
    youtube: Boolean(
      serverConfig.providers.youtubeApiKey && serverConfig.providers.youtubeChannelId,
    ),
    streamlabs: Boolean(serverConfig.providers.streamlabsSocketToken),
    streamElements: Boolean(serverConfig.providers.streamElementsJwt),
  };
}

export function getProviderConfig() {
  return serverConfig.providers;
}
