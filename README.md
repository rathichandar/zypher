# Zypher - Real-Time News Agent

A real-time news search and aggregation agent built with Zypher framework. This agent uses Anthropic's Claude AI model and Brave Search API to fetch and summarize the latest news on any topic.

## Description

This project is an AI-powered news agent that:
- Searches the web in real-time using Brave Search API
- Uses Claude Sonnet 4 to analyze and summarize news articles
- Provides structured news summaries with headlines, summaries, sources, dates, and URLs
- Identifies key trends and explains why the news matters
- Returns the 5 most recent and relevant news stories on a given topic

## Prerequisites

- [Deno](https://deno.com/) (latest version recommended)
- Anthropic API key ([Get one here](https://console.anthropic.com/))
- Brave Search API key ([Get one here](https://brave.com/search/api/))

## Setup

1. **Clone or download this repository**

2. **Create a `.env` file** in the project root with your API keys:
   ```env
   ANTHROPIC_API_KEY=your_anthropic_api_key_here
   BRAVE_API_KEY=your_brave_api_key_here
   ```

3. **Install dependencies** (Deno will handle this automatically on first run)

## Usage

Run the agent with a topic as an argument:

```bash
deno run --allow-env --allow-read --allow-run news-agent.ts "your topic here"
```

### Examples

```bash
# Search for latest AI news (default topic)
deno run --allow-env --allow-read --allow-run news-agent.ts

# Search for specific topics
deno run --allow-env --allow-read --allow-run news-agent.ts "quantum computing breakthroughs"
deno run --allow-env --allow-read --allow-run news-agent.ts "climate change policy"
deno run --allow-env --allow-read --allow-run news-agent.ts "space exploration"
```

## Output

The agent will provide:
- **5 Recent News Stories** with headlines, summaries, sources, dates, and URLs
- **Key Trends** emerging from the stories
- **Why It Matters** - significance of these developments
- **Stats** including tools used and response length

## Required Permissions

The script requires the following Deno permissions:
- `--allow-env` - to read environment variables
- `--allow-read` - to read project files
- `--allow-run` - to run the Brave Search MCP server

## Dependencies

- `@corespeed/zypher` - Zypher framework for AI agents
- `@std/dotenv` - Environment variable management
- `rxjs-for-await` - Reactive streams handling

## Troubleshooting

- **"Environment variable not set"**: Make sure your `.env` file exists and contains both `ANTHROPIC_API_KEY` and `BRAVE_API_KEY`
- **"Failed to connect to Brave Search"**: Verify your Brave API key is correct and has sufficient credits
- **Permission errors**: Ensure you're using all required Deno flags (`--allow-env --allow-read --allow-run`)

## License

This project is provided as-is for educational and personal use.

