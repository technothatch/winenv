import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { getEnv, setEnv } from "./ops.js";

export function registerEnvTools(server: McpServer): void {
  server.tool(
    "get_env",
    "Get a process environment variable value.",
    { name: z.string() },
    async ({ name }) => {
      const value = await getEnv(name);
      return { content: [{ type: "text", text: `winenv: ${name}=${value ?? ""}` }] };
    },
  );

  server.tool(
    "set_env",
    "Set a process environment variable value (propagates to subsequently spawned children).",
    { name: z.string(), value: z.string() },
    async ({ name, value }) => {
      setEnv(name, value);
      return { content: [{ type: "text", text: `winenv: set ${name}=${value}` }] };
    },
  );
}
