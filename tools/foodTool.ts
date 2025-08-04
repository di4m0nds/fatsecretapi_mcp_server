import CONFIG from "../utils/config"
import { makeApiRequest } from "../api/fatSecretRequest";
import { FoodValidation } from "../utils/validations";
import { errorHandler } from "../utils/errorFactory";
import { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { HELPER } from "../utils/helper";

export async function fetchFood({ query, maxResults }: { query: string, maxResults: number }): Promise<CallToolResult> {
  try {
    const params = {
      search_expression: query,
      max_results: Math.min(Math.max(maxResults || 10, 1), 20).toString()
    };

    const data = await makeApiRequest(CONFIG.METHODS.FOODS_SEARCH, params, "premier");
    const foodResults = data?.foods_search?.results?.food;
    FoodValidation.foods(foodResults)

    const foods = Array.isArray(foodResults) ? foodResults : [foodResults];
    return HELPER.callToolResponse(`Found ${foods.length} food(s) for "${query}":\n\n${JSON.stringify(foods, null, 3)}`);
  } catch (error) {
    return errorHandler(error)
  }
}

export async function fetchFoodDetails({ foodId }: { foodId: string }): Promise<CallToolResult> {
  try {
    const params = { food_id: foodId };

    const data = await makeApiRequest(CONFIG.METHODS.GET_FOOD, params, "basic");
    const food = data?.food;
    FoodValidation.foodById(food, foodId)

    return HELPER.callToolResponse(`SERVINGS:\n\n${JSON.stringify(food.servings)}`);
  } catch (error) {
    return errorHandler(error)
  }
}