import { PipedreamClient } from '@pipedream/sdk';

let _pd: PipedreamClient | undefined;

export function pdClient(): PipedreamClient {
  if (_pd) return _pd;

  // Ensure environment variables are properly passed
  _pd = new PipedreamClient({
    clientId: process.env.PIPEDREAM_CLIENT_ID!,
    clientSecret: process.env.PIPEDREAM_CLIENT_SECRET!,
    projectId: process.env.PIPEDREAM_PROJECT_ID!,
    projectEnvironment: process.env.PIPEDREAM_PROJECT_ENVIRONMENT || 'production'
  });

  return _pd;
}

export const pdHeaders = async (exuid: string) => {
  const accessToken = await pdClient().rawAccessToken;

  // Debug logging for Vercel
  console.log('DEBUG: Pipedream env vars check:', {
    CLIENT_ID: process.env.PIPEDREAM_CLIENT_ID ? 'SET' : 'UNDEFINED',
    CLIENT_SECRET: process.env.PIPEDREAM_CLIENT_SECRET ? 'SET' : 'UNDEFINED',
    PROJECT_ID: process.env.PIPEDREAM_PROJECT_ID ? 'SET' : 'UNDEFINED',
    ENVIRONMENT: process.env.PIPEDREAM_PROJECT_ENVIRONMENT || 'UNDEFINED',
    ACCESS_TOKEN: accessToken ? 'SET' : 'UNDEFINED'
  });

  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "x-pd-project-id": process.env.PIPEDREAM_PROJECT_ID || '',
    "x-pd-environment": process.env.PIPEDREAM_PROJECT_ENVIRONMENT || 'production',
    "x-pd-external-user-id": exuid,
  };

  console.log('DEBUG: Headers being sent:', {
    ...headers,
    Authorization: headers.Authorization ? 'Bearer [REDACTED]' : 'UNDEFINED'
  });

  return headers;
};
