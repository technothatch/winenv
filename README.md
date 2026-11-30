# winenv

**Windows environment variable get/set for AI agents and CLIs.**

When an agent or automation needs to read or write environment variables that child processes will inherit, there was no first-class tool on Windows.

`winenv` exposes `get_env` / `set_env` over MCP and a CLI.

## Install

```bash
npm install -g @technothatch/winenv
```

## MCP tools

- `get_env` — get a process environment variable value.
- `set_env` — set a process environment variable value (propagates to subsequently spawned children).

## CLI

```bash
winenv get <name>
winenv set <name> <value>
```

## Development

```bash
npm install
npm run build
npm test
npm run test:e2e
```

## License

MIT
