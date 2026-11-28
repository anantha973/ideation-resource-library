import type {IncomingMessage, ServerResponse} from 'node:http';
import {extractUrlMetadata} from '../lib/metadata.ts';

interface VercelRequestLike extends IncomingMessage {
  body?: unknown;
}

interface VercelResponseLike extends ServerResponse {
  status?: (code: number) => VercelResponseLike;
  json?: (data: unknown) => void;
}

async function readJsonBody(req: VercelRequestLike): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return {};
    }
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  if (!chunks.length) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export default async function handler(req: VercelRequestLike, res: VercelResponseLike) {
  const sendJson = (status: number, data: unknown) => {
    if (typeof res.status === 'function' && typeof res.json === 'function') {
      const target = res.status(status);
      if (typeof target.json === 'function') {
        target.json(data);
        return;
      }
    }
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(data));
  };

  if (req.method !== 'POST') {
    sendJson(405, {ok: false, error: 'Method not allowed'});
    return;
  }

  const body = await readJsonBody(req);
  const rawUrl = typeof body?.url === 'string' ? body.url : '';
  const {status, payload} = await extractUrlMetadata(rawUrl);
  sendJson(status, payload);
}
