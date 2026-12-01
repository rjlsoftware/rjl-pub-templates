# AI-Native Development Journey - Templates

Complete example files from the free online book
[AI-Native Development Journey](https://rjl.pub/) by RJ Lindelof, ready to copy into a repository
and adapt. Each file is the same as the block on [rjl.pub/templates](https://rjl.pub/templates/),
where the chapter that explains it is linked.

| File | What it is | Explained in |
|------|------------|--------------|
| [`CLAUDE.md`](CLAUDE.md) | CLAUDE.md starter | Chapter 3 |
| [`AGENTS.md`](AGENTS.md) | AGENTS.md starter | Chapter 3 |
| [`intents/migrate-legacy-page.intent.yaml`](intents/migrate-legacy-page.intent.yaml) | Intent specification | Chapter 4 |
| [`evals/migrate-page.eval.yaml`](evals/migrate-page.eval.yaml) | Eval file with a CI gate | Chapter 21 |
| [`workflows/ai-review.yml`](workflows/ai-review.yml) | AI code review workflow | Chapter 19 |
| [`mcp/mcp.json.example`](mcp/mcp.json.example) | .mcp.json project configuration | Chapter 5 |
| [`mcp/custom-api-server.js`](mcp/custom-api-server.js) | Custom MCP server | Chapter 8 |
| [`rules/project-rules.mdc`](rules/project-rules.mdc) | Project rules file (.cursor/rules) | Chapter 7 |
| [`agents/agent-config.js`](agents/agent-config.js) | Custom agent configuration | Chapter 14 |
| [`summaries/database-schema.md`](summaries/database-schema.md) | Context summary file | Chapter 11 |

Notes:

- `workflows/ai-review.yml` belongs in `.github/workflows/` in your repository; it is kept out of
  that folder here so it never runs in this one.
- `mcp/mcp.json.example` opens with a `//` comment line for readability; delete that line before
  saving it as `.mcp.json`.
- `rules/project-rules.mdc` goes in `.cursor/rules/` (Grok Build, formerly Cursor, reads it there).

## License

[MIT](LICENSE). Copy, change and use these files in any project, commercial or not.
