# InkDraft MCP tools

Canonical page: https://inkdraft.org/mcp-reference (checked November 28, 2026)

[Download InkDraft for iPad from the App Store](https://apps.apple.com/us/app/inkdraft/id6814674280), then use the [InkDraft setup guide](https://inkdraft.org/connect). The connector reads the currently synced document; adding the connector alone does not install or pair the iPad app.

InkDraft for iPad (`inkdraft.org`, Official MCP Registry `org.inkdraft/inkdraft`, unrelated to `inkdraft.io`) exposes a remote, read-only MCP interface for one account's current synced
iPad document. All calls, including initialization and tool listing, require OAuth
authorization with the `paper.read` scope. Document tools also require an active
InkDraft Cloud entitlement (`get_profile` remains free to call so clients can check account & subscription state). Remote readers have no ink-writing tool.

An unauthenticated crawler cannot inventory this endpoint: HTTP 401 before OAuth is
expected and does not mean the service has zero tools or is broken. Directories that
have not completed an authorized check should say "OAuth required; live tool
inventory not verified by this directory."

## The five tools

| Tool | Title | Arguments | Returns |
|---|---|---|---|
| `get_profile` | Identify connected InkDraft account | `{}` | Connected account identifier, display name, `signInMethod`, `lastSyncedAt`, `syncedDocument`, and `cloudAccess` status |
| `get_document` | Current iPad notebook metadata | `{}` | Current metadata, title, revision, `syncedAt`, and ordered page IDs for the open synced iPad notebook; no images |
| `get_full_document` | Read entire handwritten iPad document | `{cursor?}` | Up to four rendered iPad page images per response (PNG or same-dimension JPEG); follow `nextCursor` until `complete: true` |
| `get_pages` | Read selected handwritten iPad pages | `{documentId, revision, pageIds}` | One to four iPad page images at the exact current revision; follow `remainingPageIds` |
| `get_document_changes` | Read revised handwritten iPad pages | `{documentId, sinceRevision, cursor?}` | Changed page images, `removedPageIds`, title and `pageOrder` after the user edits and syncs, using a complete read from the same conversation as the baseline |

Rendered pages arrive as MCP `content` blocks with `type: "image"`, in the same order as the page metadata. Clients should accept `image/png` and `image/jpeg`. A large rendered PNG may be sent as a compressed JPEG at the same pixel dimensions. InkDraft retains the source PNG and editable ink for iPad recovery; the connector does not return editable ink or an OCR transcript.

Scope is the entire current synced document. It is not local folders, inactive
documents, Trash, or historical server versions. Opening another document on iPad
switches the shared slot after sync.

## Errors and recovery

| Situation | What to do |
|---|---|
| HTTP 401 / insufficient scope | Reauthorize through the host's normal flow with `paper.read` |
| Profile works, but document access is unavailable | Check `cloudAccess` and `signInMethod` using `get_profile`. In InkDraft on iPad, confirm the matching account and active InkDraft Cloud (restore an existing purchase if needed), then open a document and wait for Synced. See the [setup and purchase-recovery steps](CONNECT.md#already-subscribed-but-cloud-looks-inactive). Do not repeat a denied read without resolving the cause. |
| `status: "empty"` or unexpected document | Compare the connected profile with the intended iPad account and sign-in method; open the intended document and wait for Synced. Do not search other accounts. |
| `revision_conflict` | The document changed mid-read; discard partial results and restart `get_full_document` without a cursor |
| `resync_required` | Discard the old baseline and perform a new full read |
| Only text or some pages arrive | Ensure the host passes image blocks to a vision model and follows continuation |

**For MCP client developers:** HTTP 200 does not mean a read succeeded. Check for a JSON-RPC `error` or MCP result `isError: true` before processing pages ([MCP error handling](https://modelcontextprotocol.io/specification/2026-07-28/server/tools#error-handling)). A full read is ready for use only after collecting all returned batches and reaching `complete: true`. If a batch fails or pages are missing, do not answer as if you read the whole document. For local troubleshooting, record response status, completion flag, and image count without copying page images, document titles, account details, or tokens into logs.

Request templates with full JSON-RPC envelopes: [examples/mcp-call-examples.txt](examples/mcp-call-examples.txt).
