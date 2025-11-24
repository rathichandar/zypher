import "@std/dotenv/load";
import {
  AnthropicModelProvider,
  createZypherContext,
  ZypherAgent,
} from "@corespeed/zypher";
import { eachValueFrom } from "rxjs-for-await";

function getRequiredEnv(name: string): string {
  const value = Deno.env.get(name);
  if (!value) {
    throw new Error(`Environment variable ${name} is not set`);
  }
  return value;
}

console.log(" Zypher - Real-Time News Agent");

// Initialize Zypher
console.log("Initializing Zypher");
// Initializing the Zypher context
const zypherContext = await createZypherContext(Deno.cwd());
// Creating the agent with the Anthropic provider
const agent = new ZypherAgent(
  zypherContext,
  new AnthropicModelProvider({
    apiKey: getRequiredEnv("ANTHROPIC_API_KEY"),
  }),
);
console.log("Zypher agent working\n");

// Register Brave Search MCP server
console.log("Connecting to Brave Search API");
try {
  await agent.mcp.registerServer({
    id: "brave-search",
    type: "command",
    command: {
      command: "npx",
      args: ["-y", "@modelcontextprotocol/server-brave-search"],
      env: {
        BRAVE_API_KEY: getRequiredEnv("BRAVE_API_KEY"),
      },
    },
  });
  console.log("Brave Search connected\n");
} catch (error) {
  console.error("Failed to connect to Brave Search");
  console.error(`Error: ${error.message}\n`);
  Deno.exit(1);
}

console.log("─".repeat(50) + "\n");

const topic = Deno.args[0] || "latest AI news";

console.log(`Searching for: ${topic}\n`);
console.log("Fetching real-time results...\n");
console.log("═".repeat(50) + "\n");

// Create the search task
const task$ = agent.runTask(
  `Use Brave Search to find the latest news about "${topic}".
  
  Search for current, recent articles and news (from the last 7 days if possible).
  
  Provide:
  1. **5 Recent News Stories** with:
     - Headline
     - Brief summary (2-3 sentences)
     - Source and date
     - URL
  
  2. **Key Trends** (what's emerging from these stories)
  
  3. **Why It Matters** (significance of these developments)
  
  Format clearly with headers and bullet points. Focus on the most recent and relevant results.`,
  "claude-sonnet-4-20250514",
);

let response = "";
let toolsUsed = new Set();

try {
  for await (const event of eachValueFrom(task$)) {
    
    // Capture text output
    if (event.type === "text" && event.content) {
      process.stdout.write(event.content);
      response += event.content;
    }
    
    // Track tool usage
    if (event.type === "message" && event.message?.role === "assistant") {
      for (const block of event.message.content || []) {
        if (block.type === "tool_use" && block.name) {
          toolsUsed.add(block.name);
          if (block.name.includes("search") || block.name.includes("brave")) {
            console.log(`\nSearching the web...\n`);
          }
        }
      }
    }
  }
  
  if (response && !response.endsWith('\n')) {
    console.log("\n");
  }
  
  console.log("═".repeat(50));
  console.log("Search completed\n");
  
  console.log("Stats:");
  console.log(`  • Tools used: ${Array.from(toolsUsed).join(", ") || "none"}`);
  console.log(`  • Response: ${response.length} characters`);
  console.log(`  • Source: Real-time web search via Brave\n`);
  
  
  
} catch (error) {
  console.error(`\nError: ${error.message}`);
}

console.log("Done!\n");
