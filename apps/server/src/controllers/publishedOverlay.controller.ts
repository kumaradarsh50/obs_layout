import type { RequestHandler } from 'express';
import { HttpError } from '../types/api.types.js';
import type { OverlayConfig } from '../types/overlay.types.js';
import { publishedOverlayService } from '../services/publishing/publishedOverlay.service.js';

function readSlug(value: unknown) {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

export const publishOverlay: RequestHandler = async (request, response, next) => {
  try {
    const body = request.body as { config?: OverlayConfig; overlayId?: string };

    if (!body.config) {
      throw new HttpError(400, 'Overlay config is required to publish.');
    }

    const publishedOverlay = await publishedOverlayService.publish(
      body.config,
      body.overlayId,
    );

    response.status(200).json({
      ok: true,
      publishedOverlay,
    });
  } catch (error) {
    next(error);
  }
};

export const getPublicOverlay: RequestHandler = async (request, response, next) => {
  try {
    const slug = readSlug(request.params.slug);

    if (!slug) {
      throw new HttpError(400, 'Publish slug is required.');
    }

    const publishedOverlay = await publishedOverlayService.getPublicOverlay(slug);

    if (!publishedOverlay) {
      throw new HttpError(404, 'Published overlay was not found.');
    }

    response.status(200).json({
      ok: true,
      publishedOverlay,
    });
  } catch (error) {
    next(error);
  }
};
