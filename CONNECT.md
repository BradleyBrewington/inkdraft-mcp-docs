# Connect InkDraft to ChatGPT, Claude, Claude Code, Codex CLI, or Gemini CLI

Canonical page: https://inkdraft.org/connect (checked November 28, 2026)

Sign into the **same InkDraft sign-in method** (Apple, Google, or email) and account on your iPad and when connecting your assistant. Your ChatGPT or Claude account can use a different email. Apple, Google and email sign-ins create separate InkDraft accounts even when they share an email address.

## 1. Start on your iPad

1. [Get InkDraft from the App Store](https://apps.apple.com/us/app/inkdraft/id6814674280) (available in 147 countries; requires iPadOS 18 or later).
2. Open the app, sign in, and activate or restore InkDraft Cloud in **Account & connections** ($11.99/year in the US after a one-week trial; local notebook is free).
3. Open or create a document, write with Apple Pencil or import a PDF, and wait for **Synced**. Only the currently open document is shared.
4. Connect any client below. Each connection is independent.

## 2. ChatGPT

1. Open the [InkDraft ChatGPT listing](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457).
2. Install InkDraft and connect your account when prompted.
3. Sign in with the same InkDraft method and account as your iPad and allow `paper.read`.
4. Start a new chat and ask: *Read my entire InkDraft document.*

If installed tools are unavailable, start a new chat and select InkDraft with `@`.

## 3. Claude (claude.ai & Claude apps)

1. Open the [InkDraft Claude connector directory listing](https://claude.ai/directory/inkdraft) and choose **Connect**.
2. Sign in with the same InkDraft method and account as your iPad and allow `paper.read`.
3. Enable InkDraft in your conversation and ask: *Read my entire InkDraft document.*

## 4. Claude Code

Connect once in [Claude's connector directory](https://claude.ai/directory/inkdraft) (Claude Code inherits the connection when signed into the same Claude account; verify with `/mcp`), or add the remote MCP endpoint directly:

```bash
claude mcp add --transport http inkdraft https://inkdraft-accounts-565660877538.us-central1.run.app/mcp
```

Then run `/mcp` inside Claude Code to sign in via OAuth.

## 5. Codex CLI

Uses InkDraft's shared public OAuth client metadata document (no client secret):

```bash
codex mcp add inkdraft \
  --url https://inkdraft-accounts-565660877538.us-central1.run.app/mcp \
  --oauth-client-id https://inkdraft.org/oauth/codex-client.json
codex mcp login inkdraft --scopes paper.read,offline_access
```

## 6. Gemini CLI

Add to `~/.gemini/settings.json`, then run `/mcp auth inkdraft` inside Gemini CLI (note: the consumer Gemini app is not supported yet):

```json
{
  "mcpServers": {
    "inkdraft": {
      "httpUrl": "https://inkdraft-accounts-565660877538.us-central1.run.app/mcp",
      "oauth": {
        "enabled": true,
        "clientId": "https://inkdraft.org/oauth/gemini-cli-client.json",
        "scopes": ["paper.read", "offline_access"]
      }
    }
  }
}
```

## 7. Other remote MCP clients

- **Endpoint (Streamable HTTP):** `https://inkdraft-accounts-565660877538.us-central1.run.app/mcp`
- **Auth:** OAuth 2.1 with RFC 9728 protected-resource metadata discovery, PKCE S256, scopes `paper.read` (and `offline_access` where supported). Leave bearer token and custom header fields empty.
- **Requirement:** The client must pass MCP `type: "image"` (`image/png`) content blocks to a vision-capable model.

## Troubleshooting

- If the assistant sees an empty or outdated document, ask it to call `get_profile` and compare `signInMethod` and `lastSyncedAt` with **Account & connections** on your iPad.
- An unauthenticated request to `/mcp` returns HTTP 401 with a `WWW-Authenticate` challenge; that is expected.
