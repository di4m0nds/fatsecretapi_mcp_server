import fetch from "node-fetch";
import { RequestError } from "../utils/errorFactory";
import { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { HELPER } from "../utils/helper";

export async function fetchWeatherTest({ city }: { city: string; }): Promise<CallToolResult> {
  const url = `https://wttr.in/${encodeURIComponent(String(city))}?format=3`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new RequestError(`Weather API returned ${response.status}`);
    }
    const weather = await response.text();

    return HELPER.callToolResponse(`Weather for ${city}: ${weather}`)
  } catch (error) {
    return HELPER.callToolResponse(`Error fetching weather for ${city}: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}