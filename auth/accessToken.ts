import { AccessTokenInterface } from "../utils/types";
import CONFIG from "../utils/config"
import { AccessTokenError } from "../utils/errorFactory";

let currentToken: AccessTokenInterface | null = null;

export async function getAccessToken(scope: string = "premier"): Promise<AccessTokenInterface> {
  // Check if current token is still valid (with 5 minute buffer)
  const now = Math.floor(Date.now() / 1000);
  if (currentToken && currentToken.expires_at > now + 300) {
    return currentToken;
  }

  if (!CONFIG.CLIENT_ID || CONFIG.CLIENT_ID === "YOUR_CLIENT_ID" || !CONFIG.CLIENT_SECRET || CONFIG.CLIENT_SECRET === "YOUR_CLIENT_SECRET") {
    throw new AccessTokenError(`
      FatSecret API credentials are not configured. Please set FATSECRET_CLIENT_ID and FATSECRET_CLIENT_SECRET environment variables.
      Values found:
      CLIENT_ID: ${CONFIG.CLIENT_ID} <${typeof CONFIG.CLIENT_ID}>
      CLIENT_SECRET: ${CONFIG.CLIENT_SECRET} <${typeof CONFIG.CLIENT_SECRET}>
    `);
  }

  try {
    const response = await fetch(CONFIG.TOKEN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Authorization": `Basic ${Buffer.from(`${CONFIG.CLIENT_ID}:${CONFIG.CLIENT_SECRET}`).toString('base64')}`
      },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        scope: scope
      })
    });

    const responseText = await response.text();

    if (!response.ok) {
      throw new AccessTokenError(`Token request failed: ${response.status} ${response.statusText}. Response: ${responseText}`);
    }

    let tokenData;
    try {
      tokenData = JSON.parse(responseText) as {
        access_token: string;
        token_type: string;
        expires_in: number;
      };
    } catch (parseError) {
      throw new AccessTokenError(`Invalid JSON in token response: ${responseText}`);
    }

    if (!tokenData.access_token) {
      throw new AccessTokenError(`No access token in response: ${responseText}`);
    }

    return {
      token: tokenData.access_token,
      expires_at: now + tokenData.expires_in,
      scope: scope.split(' ')
    } as AccessTokenInterface;
  } catch (error) {
    throw new AccessTokenError(`Failed to obtain access token: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}