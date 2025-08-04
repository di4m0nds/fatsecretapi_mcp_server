import { CallToolResult } from "@modelcontextprotocol/sdk/types.js"
import { HELPER } from "./helper"

const createErrorFactory = function (name: string) {
  return class BusinessError extends Error {
    constructor(message: string) {
      super(message)
      this.name = name
    }
  }
}

export const AccessTokenError = createErrorFactory('AccessTokenError')
export const RequestError = createErrorFactory('RequestError')

export const FoodsError = createErrorFactory('FoodsError')
export const RecipesError = createErrorFactory('RecipesError')

export const errorHandler = (error: any): CallToolResult => {
  if (!(error instanceof Error)) {
    return HELPER.callToolResponse(`An unexpected error occurred: ${String(error)}`)
  }

  if (error.name === 'FoodsError') {
    return HELPER.callToolResponse(`Failed to search foods: ${error.message}`)
  } 

  if (error.name === 'RecipesError') {
    return HELPER.callToolResponse(`Failed to search recipes: ${error.message}`) 
  } 

  if (error.name === 'AccessTokenError') {
    return HELPER.callToolResponse(`Access token error: ${error.message}`)
  }

  return HELPER.callToolResponse(`An unexpected error occurred: ${error.message}`)
}