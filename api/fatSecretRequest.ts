import { getAccessToken } from "../auth/accessToken";
import CONFIG from "../utils/config"
import { RequestError } from "../utils/errorFactory";

export async function makeApiRequest(method: string, params: Record<string, string>, scope: string = "basic"): Promise<any> {
  const { token } = await getAccessToken(scope);

  const requestParams = new URLSearchParams({
    method,
    ...params,
    ...CONFIG.API_PARAMS,
  });

  const response = await fetch(CONFIG.API_BASE_URL, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: requestParams
  });

  const responseText = await response.text();

  if (!response.ok) {
    throw new RequestError(`API request failed: ${response.status} ${response.statusText}. Response: ${responseText.substring(0, 200)}`);
  }

  try {
    return JSON.parse(responseText);
  } catch (parseError) {
    throw new RequestError(`Invalid JSON response from API: ${responseText.substring(0, 200)}`);
  }
}