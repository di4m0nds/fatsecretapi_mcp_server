import CONFIG from "../utils/config"
import { makeApiRequest } from "../api/fatSecretRequest";
import { RecipeValidation } from "../utils/validations";
import { errorHandler } from "../utils/errorFactory";
import { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { HELPER } from "../utils/helper";

export async function fetchRecipes({ query, maxResults }: { query: string, maxResults: number }): Promise<CallToolResult> {
  try {
    const params = {
      search_expression: query,
      max_results: Math.min(Math.max(maxResults || 10, 1), 20).toString()
    };

    const data = await makeApiRequest(CONFIG.METHODS.RECIPES_SEARCH, params, "basic");
    let recipes = data?.recipes;
    RecipeValidation.recipes(recipes)

    return HELPER.callToolResponse(`Found ${recipes.recipe.length} recipe(s) for "${query}":\n\n${JSON.stringify(recipes)}`)
  } catch (error) {
    return errorHandler(error);
  }
}

export async function fetchRecipeDetails({ recipeId }: { recipeId: string }): Promise<CallToolResult> {
  try {
    const params = { recipe_id: recipeId };

    const data = await makeApiRequest(CONFIG.METHODS.GET_RECIPE, params, "basic");
    const recipe = data?.recipe;
    RecipeValidation.recipeById(recipe, recipeId)

    return HELPER.callToolResponse(`${JSON.stringify(recipe)}`)
  } catch (error) {
    return errorHandler(error);
  }
}