import type { RequestHandler } from 'express';
import { defaultUser } from '../data/defaultUser.js';

export type AuthenticatedRequestLocals = {
  user: typeof defaultUser;
  workspaceId: string;
};

export const attachMockAuth: RequestHandler = (_request, response, next) => {
  response.locals.auth = {
    user: defaultUser,
    workspaceId: 'workspace_missevil',
  } satisfies AuthenticatedRequestLocals;
  next();
};
