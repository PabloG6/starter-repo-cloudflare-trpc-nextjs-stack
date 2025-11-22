import { fetchRequestHandler } from '@trpc/server/adapters/fetch';
import { createContext } from './context';
import { appRouter } from './router';
import { env } from 'cloudflare:workers';

// Get allowed origins based on environment

const isOriginAllowed = (origin: string | null): boolean => {
  if (!origin) return false;
  const allowedOrigins = env.ALLOWED_ORIGINS.split(',').map(origin => origin.trim());
  return allowedOrigins.includes(origin);
};

const getCorsHeaders = (request: Request) => {
  const origin = request.headers.get('origin');
  const allowed = isOriginAllowed(origin);
  
  return {
    'Access-Control-Allow-Origin': allowed ? origin! : 'null',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Max-Age': '86400',
  };
};

export default {
  async fetch(request: Request, env: CloudflareBindings): Promise<Response> {
    const corsHeaders = getCorsHeaders(request);

    // Handle CORS preflight requests
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: corsHeaders,
      });
    }

    // Reject requests from disallowed origins
    const origin = request.headers.get('origin');
    if (origin && !isOriginAllowed(origin)) {
      return new Response('Origin not allowed', {
        status: 403,
        headers: corsHeaders,
      });
    }

    // Handle tRPC requests
    const response = await fetchRequestHandler({
      endpoint: '/api/trpc',
      req: request,
      router: appRouter,
      createContext,
    });

    // Add CORS headers to the response
    Object.entries(corsHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });

    return response;
  },
};
