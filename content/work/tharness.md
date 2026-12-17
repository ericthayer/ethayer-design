+++
title = "tharness · Case Study · Eric Thayer"
headline = "tharness"
tagline = "One MCP server that serves design-system tokens to any agent host."
year = "2026"
role = "Author"
stack = ["MCP", "TypeScript", "Design tokens"]
glyph = "TH"
color = "#F83800"
link = "https://github.com/ericthayer/tharness"
linkLabel = "View on GitHub"
weight = 2
headerStyle = "small bg-dark gradient-blue-purple-270"
+++

## The problem

Agents that generate UI guess at colors, spacing and type because they cannot see the design system. Each tool (Claude Code, Copilot, cloud sessions) needs its own setup, and the guesses drift.

## The approach

tharness is a single MCP server built around one shared factory with two entry points:

- **Remote:** a stateless Streamable HTTP endpoint on Netlify Functions, with bearer-token auth and a per-IP rate limit, for any host that accepts an MCP URL.
- **Local:** the same server over stdio for hosts that only run local tools.

Tokens are W3C DTCG JSON, flattened to dot paths with aliases resolved. Agents call `get_token` or `list_tokens`, or read the whole map as a resource. The HTTP handler uses web-standard `Request` and `Response`, so it ports to Workers, Deno or Bun.

## The outcome

Agents look tokens up instead of inventing them. Swapping in a real design system means replacing one JSON export. Tests run an in-memory MCP client against both the server and the HTTP handler.
