# InkDraft MCP tools

Canonical page: https://inkdraft.org/mcp-reference (checked November 28, 2026)

InkDraft for iPad (`inkdraft.org`, Official MCP Registry `org.inkdraft/inkdraft`, unrelated to `inkdraft.io`) exposes a remote, read-only MCP interface for one account's current synced
iPad document. All calls, including initialization and tool listing, require OAuth
authorization with the `paper.read` scope. Document tools also require an active
InkDraft Cloud entitlement (`get_profile` remains free to call so clients can check account & subscription state). Remote readers have no ink-writing tool.

An unauthenticated crawler cannot inventory this endpoint: HTTP 401 before OAuth is
expected and does not mean the service has zero tools or is broken. Directories that
have not completed an authorized check should say "OAuth required; live tool
inventory not verified by this directory."

## The five tools

| Tool | Arguments | Returns |
|---|---|---|
| `get_profile` | `{}` | Connected account identifier, display name, `signInMethod`, `lastSyncedAt`, `syncedDocument`, and `cloudAccess` status |
| `get_document` | `{}` | Current metadata, revision, `syncedAt`, and ordered page IDs; no images |
| `get_full_document` | `{cursor?}` | Up to four rendered page images per response; follow `nextCursor` until `complete: true` |
| `get_pages` | `{documentId, revision, pageIds}` | One to four pages at the exact current revision; follow `remainingPageIds` |
| `get_document_changes` | `{documentId, sinceRevision, cursor?}` | Changed page images, `removedPageIds`, title and `pageOrder` since a complete read |

Rendered pages arrive as MCP `content` blocks with `type: "image"`, in the same order as the page metadata. Clients should accept `image/png` and `image/jpeg`. A large rendered PNG may be sent as a compressed JPEG at the same pixel dimensions. InkDraft retains the source PNG and editable ink for iPad recovery; the connector does not return editable ink or an OCR transcript.

Scope is the entire current synced document. It is not local folders, inactive
documents, Trash, or historical server versions. Opening another document on iPad
switches the shared slot after sync.

## Errors and recovery

| Situation | What to do |
|---|---|
| HTTP 401 / insufficient scope | Reauthorize through the host's normal flow with `paper.read` |
| `status: "empty"` | No synced document; open one on iPad and wait for Synced |
| `revision_conflict` | The document changed mid-read; discard partial results and restart `get_full_document` without a cursor |
| `resync_required` | Discard the old baseline and perform a new full read |
| Only text or some pages arrive | Ensure the host passes image blocks to a vision model and follows continuation |

Request templates with full JSON-RPC envelopes: [examples/mcp-call-examples.txt](examples/mcp-call-examples.txt).
