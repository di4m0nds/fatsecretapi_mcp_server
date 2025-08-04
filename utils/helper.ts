import { CallToolResult } from "@modelcontextprotocol/sdk/types.js";

export const HELPER = {
    callToolResponse: (response: string ): CallToolResult => {
        return {
            content: [{
                type: "text",
                text: response,
            }]
        };
    }
}