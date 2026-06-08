import { createServer } from 'node:http';
import { serverConfig } from './env.mjs';
import {
  DEFAULT_OVERLAY_STATE,
  normalizeOverlayState,
} from './overlay-state.mjs';
import { getConfiguredProviders } from './providers/live-data-config.mjs';

let Server;

try {
  ({ Server } = await import('socket.io'));
} catch {
  console.error('Socket.IO is not installed. Run `npm install` before `npm run dev:server`.');
  process.exit(1);
}

const MAX_BODY_BYTES = 64 * 1024;

let overlayState = { ...DEFAULT_OVERLAY_STATE };

function getCorsOrigin(request) {
  const requestOrigin = request.headers.origin;
  return requestOrigin && serverConfig.clientOrigins.includes(requestOrigin)
    ? requestOrigin
    : serverConfig.clientOrigins[0];
}

function isAuthorizedUpdateRequest(request) {
  if (!serverConfig.updateToken) {
    return true;
  }

  const authHeader = request.headers.authorization ?? '';
  const bearerToken = authHeader.startsWith('Bearer ')
    ? authHeader.slice('Bearer '.length)
    : '';
  const headerToken = request.headers['x-overlay-token'];

  return bearerToken === serverConfig.updateToken || headerToken === serverConfig.updateToken;
}

function sendJson(request, response, statusCode, body) {
  response.writeHead(statusCode, {
    'access-control-allow-origin': getCorsOrigin(request),
    'access-control-allow-methods': 'GET,POST,OPTIONS',
    'access-control-allow-headers': 'authorization,content-type,x-overlay-token',
    'content-type': 'application/json',
  });
  response.end(JSON.stringify(body));
}

async function readJsonBody(request) {
  const chunks = [];
  let totalBytes = 0;

  for await (const chunk of request) {
    totalBytes += chunk.byteLength;

    if (totalBytes > MAX_BODY_BYTES) {
      throw new Error('Request body too large');
    }

    chunks.push(chunk);
  }

  if (chunks.length === 0) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function broadcastOverlayState() {
  io.emit('overlay:state', overlayState);
}

const httpServer = createServer(async (request, response) => {
  const requestUrl = new URL(request.url ?? '/', `http://${request.headers.host}`);

  if (request.method === 'OPTIONS') {
    sendJson(request, response, 204, {});
    return;
  }

  if (request.method === 'GET' && requestUrl.pathname === '/health') {
    sendJson(request, response, 200, {
      ok: true,
      service: 'miss-evil-live-overlay-api',
      socketClients: io.engine.clientsCount,
      providers: getConfiguredProviders(),
    });
    return;
  }

  if (request.method === 'GET' && requestUrl.pathname === '/state') {
    sendJson(request, response, 200, {
      ok: true,
      state: overlayState,
    });
    return;
  }

  if (request.method === 'POST' && requestUrl.pathname === '/update') {
    if (!isAuthorizedUpdateRequest(request)) {
      sendJson(request, response, 401, {
        ok: false,
        error: 'Missing or invalid overlay update token',
      });
      return;
    }

    try {
      const body = await readJsonBody(request);
      overlayState = normalizeOverlayState({ ...overlayState, ...body });
      broadcastOverlayState();
      sendJson(request, response, 200, {
        ok: true,
        state: overlayState,
      });
    } catch (error) {
      sendJson(request, response, 400, {
        ok: false,
        error: error.message || 'Invalid JSON body',
      });
    }

    return;
  }

  sendJson(request, response, 404, {
    ok: false,
    error: 'API route not found',
    routes: ['GET /health', 'GET /state', 'POST /update'],
  });
});

const io = new Server(httpServer, {
  cors: {
    origin: serverConfig.clientOrigins,
    methods: ['GET', 'POST'],
  },
});

io.on('connection', (socket) => {
  io.emit('overlay:connected-clients', io.engine.clientsCount);

  socket.on('overlay:hello', ({ role, state } = {}) => {
    if (role === 'control' && state) {
      overlayState = normalizeOverlayState(state);
      socket.broadcast.emit('overlay:state', overlayState);
    }

    socket.emit('overlay:state', overlayState);
  });

  socket.on('overlay:update', ({ state } = {}) => {
    if (!state) {
      return;
    }

    overlayState = normalizeOverlayState(state);
    broadcastOverlayState();
  });

  socket.on('overlay:get', () => {
    socket.emit('overlay:state', overlayState);
  });

  socket.on('disconnect', () => {
    io.emit('overlay:connected-clients', io.engine.clientsCount);
  });
});

httpServer.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${serverConfig.port} is already in use. Set OVERLAY_SOCKET_PORT to another port.`);
    process.exit(1);
  }

  if (error.code === 'EPERM') {
    console.error(`Permission denied while binding ${serverConfig.host}:${serverConfig.port}. Run from your local terminal or allow localhost binding.`);
    process.exit(1);
  }

  throw error;
});

httpServer.listen(serverConfig.port, serverConfig.host, () => {
  console.log(`MissEVIL overlay API + Socket.IO server running on http://${serverConfig.host}:${serverConfig.port}`);
});

function shutdown() {
  io.close(() => {
    httpServer.close(() => {
      console.log('MissEVIL overlay API server stopped.');
      process.exit(0);
    });
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
