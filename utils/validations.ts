import { FoodsError, RecipesError } from "./errorFactory"

export class FoodValidation {
  static foods (foods: any) {
    if (!foods) throw new FoodsError(`[ERROR] Something just happened. No foods found.\n\n`)
  }

  static foodById(food: any, foodId: string) {
    if (!food) throw new FoodsError(`[ERROR] Something just happened. No food found with ID "${foodId}".\n\n`)
  }
}

export class RecipeValidation {
  static recipes (recipes: any) {
    if (!recipes) throw new RecipesError(`[ERROR] Something just happened. No recipes found.\n\n`)
  }

  static recipeById(recipe: any, recipeId: string) {
    if (!recipe) throw new RecipesError(`[ERROR] Something just happened. No recipe found with ID "${recipeId}".\n\n`)
  }
}

