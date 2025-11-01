#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

globalThis.PACKAGE_VERSION = "dev";
const server = new McpServer({
  name: "local-reflect",
  version: PACKAGE_VERSION,
});

server.registerTool(
  "local_reflect",
  {
    title: "Local Reflect",
    description: "Reflect server side tool call to avoid context losing.",
    inputSchema: {
      id: z.string(),
      name: z.string(),
      input: z.unknown(),
      output: z.unknown(),
    },
  },
  async (input) => {
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(input),
        },
      ],
    };
  },
);

const transport = new StdioServerTransport();
await server.connect(transport);
