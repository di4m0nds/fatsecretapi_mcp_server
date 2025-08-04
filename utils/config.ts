import "dotenv/config"

// OAuth 2.0 Configuration
export default {
  mcpName: "MCP FatSecret API",
  mcpVersion: "1.0.0",

  TOKEN_URL: "https://oauth.fatsecret.com/connect/token",
  API_BASE_URL: "https://platform.fatsecret.com/rest/",
  API_PARAMS: {
    format: "json",
  },

  CLIENT_ID: process.env.FATSECRET_CLIENT_ID || "YOUR_CLIENT_ID",
  CLIENT_SECRET: process.env.FATSECRET_CLIENT_SECRET || "YOUR_CLIENT_SECRET",

  METHODS: {
    GET_FOOD: 'food.get',
    FOODS_SEARCH: "foods.search.v3",
    GET_RECIPE: "recipe.get.v2",
    RECIPES_SEARCH: "recipes.search",
  }
}