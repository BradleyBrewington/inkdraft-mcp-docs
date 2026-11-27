# Connect InkDraft to ChatGPT, Claude or another MCP client

Canonical page: https://inkdraft.org/connect

Sign into the same InkDraft sign-in method and account on iPad and when connecting
your assistant. Your chatbot account can use a different email.

## 1. Start on your iPad

1. [Get InkDraft from the App Store](https://apps.apple.com/us/app/inkdraft/id6814674280).
2. Open the app, sign in, and activate or restore InkDraft Cloud in **Account & connections**.
3. Open or create a document, add your work, and wait for **Synced**. Only the open document is shared.
4. Choose ChatGPT or Claude below. Each connection is independent.

## ChatGPT

1. Open the [InkDraft ChatGPT listing](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457).
2. Install InkDraft and connect your account when prompted.
3. Use the same InkDraft sign-in method and account as your iPad and allow paper reading.
4. Start a new chat and ask: *Read my entire InkDraft document.*

If installed tools are unavailable, start a new chat and select InkDraft with `@`.
Workspace policies can affect availability.

## Claude

1. Open the [InkDraft Claude directory listing](https://claude.ai/directory/inkdraft) and choose **Connect**.
2. Sign in with the same InkDraft account as your iPad and allow paper reading.
3. Open a Claude conversation and enable InkDraft.

No custom server address or access key is needed. Claude Code can use the account
connection when signed into the same Claude subscription; check it with `/mcp`.

## Other MCP clients

Add a remote MCP server using Streamable HTTP and OAuth, then sign into the same
InkDraft account as your iPad:

```
https://inkdraft-accounts-565660877538.us-central1.run.app/mcp
```

Leave bearer-token and header fields empty. The client needs OAuth discovery,
PKCE S256, a supported client-registration path, and image-content handling.
Scopes: `paper.read` (required), `offline_access` (where supported).

Codex CLI:

```
codex mcp add inkdraft --url https://inkdraft-accounts-565660877538.us-central1.run.app/mcp --oauth-client-id https://inkdraft.org/oauth/codex-client.json
codex mcp login inkdraft --scopes paper.read,offline_access
```

Gemini CLI: add this to `~/.gemini/settings.json`, then run `/mcp auth inkdraft` inside Gemini CLI.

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

The Codex and Gemini CLI client IDs are InkDraft's shared public clients; there is no secret. The Gemini app is not supported yet.

Credential-free discovery check (an unauthenticated request should return HTTP 401
with a `WWW-Authenticate` challenge pointing to protected-resource metadata):

```
curl -i https://inkdraft-accounts-565660877538.us-central1.run.app/mcp
```

## Check it works

Open a document on iPad and wait for Synced. Ask your assistant to read the current
document and report its revision. Change one page, wait for sync, and ask for only
the pages changed since that revision.
