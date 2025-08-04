import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { z } from "zod"

import CONFIG from "./utils/config";
import { fetchWeatherTest } from "./tools/weatherTool";
import { fetchFood, fetchFoodDetails } from "./tools/foodTool";
import { fetchRecipeDetails, fetchRecipes } from "./tools/recipeTool";


const server = new McpServer({
  name: CONFIG.mcpName,
  version: CONFIG.mcpVersion,
});

server.registerTool(
  "fetch-weather-test",
  {
    title: "Weather Fetcher",
    description: "Get weather data for a city",
    inputSchema: {
      city: z.string().describe("City name to get weather for")
    }
  },
  async ({ city }) => await fetchWeatherTest({ city }),
);

server.registerTool(
  "search-foods",
  {
    title: "FatSecret Food Search",
    description: "Search for foods using FatSecret's API",
    inputSchema: {
      query: z.string().describe("Search keyword (e.g. apple, chicken breast, etc.)"),
      maxResults: z.number().optional().default(20).describe("Maximum number of results (1-50)")
    }
  },
  async ({ query, maxResults }) => await fetchFood({ query, maxResults })
);

server.registerTool(
  "get-food-details",
  {
    title: "Get Food Details",
    description: "Get detailed nutrition information for a specific food by ID",
    inputSchema: {
      foodId: z.string().describe("Food ID from search results")
    }
  },
  async ({ foodId }) => await fetchFoodDetails({ foodId })
);

server.registerTool(
  "search-recipes",
  {
    title: "FatSecret Recipe Search",
    description: "Search for recipes using FatSecret's API",
    inputSchema: {
      query: z.string().describe("Search keyword (e.g. salmon, pasta, etc.) Must be simple for the API search."),
      maxResults: z.number().optional().default(10).describe("Maximum number of results (1-20)")
    }
  },
  async ({ query, maxResults }) => await fetchRecipes({ query, maxResults })
);

server.registerTool(
  "get-recipe-details",
  {
    title: "Get Recipe Details",
    description: "Get detailed information for a specific recipe by ID",
    inputSchema: {
      recipeId: z.string().describe("Recipe ID from search results")
    }
  },
  async ({ recipeId }) => await fetchRecipeDetails({ recipeId })
);

// Initialize server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});