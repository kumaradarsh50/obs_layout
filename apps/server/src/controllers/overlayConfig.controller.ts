import type { RequestHandler } from 'express';
import { defaultUser } from '../data/defaultUser.js';
import { overlayConfigService } from '../services/overlayConfig.service.js';

function getUserId(queryValue: unknown) {
  return typeof queryValue === 'string' && queryValue.trim()
    ? queryValue
    : defaultUser.id;
}

export const getOverlayConfig: RequestHandler = async (
  request,
  response,
  next,
) => {
  try {
    const config = await overlayConfigService.getConfig(
      getUserId(request.query.userId),
    );
    response.status(200).json(config);
  } catch (error) {
    next(error);
  }
};

export const putOverlayConfig: RequestHandler = async (
  request,
  response,
  next,
) => {
  try {
    const config = await overlayConfigService.saveConfig(
      request.body,
      getUserId(request.query.userId),
    );
    response.status(200).json(config);
  } catch (error) {
    next(error);
  }
};
