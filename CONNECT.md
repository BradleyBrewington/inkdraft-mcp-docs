# Connect InkDraft to ChatGPT or Claude

**Found InkDraft in ChatGPT or Claude? Start on your iPad.** Adding the connector does not install the iPad app or give the assistant a document to read.

**Reading this on your phone?** InkDraft requires an iPad with iPadOS 18 or later; it does not run on iPhone or Android phones. Copy this guide's link and send it to yourself to open on your iPad, or on iPhone share the guide to your own iPad with AirDrop if available. Then open the App Store link below from your iPad.

[**Download InkDraft for iPad from the App Store**](https://apps.apple.com/app/inkdraft/id6814674280). Open InkDraft and sign in. Before starting a new InkDraft Cloud trial or subscription for assistant access, check the intended assistant account as described below. Activate or restore InkDraft Cloud, then open a document. Tap the **Document** menu (page icon), check the **Sync** section, and wait for the status to begin with **Synced**. Back in ChatGPT or Claude, connect using the same InkDraft account and sign-in method, enable InkDraft in the chat, and ask: *Read my entire InkDraft document.*

Outside the U.S.? Choose your Apple Account storefront in the [regional link table](#app-store-links-by-region). The [country-unspecified InkDraft listing](https://apps.apple.com/app/inkdraft/id6814674280) identifies the same app, but may show the U.S. storefront in a web browser.

**Does the listing mention TestFlight?** No TestFlight invitation is needed for the public App Store version in supported regions. Use the App Store link above, then return to your assistant to connect.

<h2 id="open-on-ipad">On your computer? Open InkDraft on your iPad</h2>

Scan this code with the **Camera app on your iPad**, then open the Apple App Store result. The code goes directly to Apple's InkDraft listing, not a sign-in page or tracking service. If you are already on your iPad, [tap to open the App Store listing](https://apps.apple.com/app/inkdraft/id6814674280) instead. Availability and pricing depend on your App Store region.

<a href="https://apps.apple.com/app/inkdraft/id6814674280"><img src="assets/inkdraft-ipad-app-store-qr.png" width="246" height="246" alt="QR code for the InkDraft iPad App Store listing; tap the image or the text link instead if already on the iPad"></a>

Open InkDraft, complete the steps below and wait for Synced. Then return to your ChatGPT or Claude conversation on your computer. Without the iPad app and a synced document, the connector has nothing to read.

Canonical page: [Connect InkDraft](https://inkdraft.org/connect). This guide also includes separate developer recipes for Claude Code and Codex CLI, plus an unverified legacy Gemini CLI recipe.

Sign into the **same InkDraft sign-in method** (Apple, Google, or email) and account on your iPad and when connecting your assistant. Your ChatGPT or Claude account can use a different email. Apple, Google and email sign-ins create separate InkDraft accounts even when they share an email address.

## 1. Start on your iPad

**Before starting a new Cloud trial:** While signed in to the ChatGPT or Claude account and workspace you actually plan to use, open the [InkDraft ChatGPT listing](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457) or [InkDraft Claude listing](https://claude.ai/directory/inkdraft). Check that you can install/connect InkDraft, or that it is already available in your account. If you choose the optional Claude plugin bundle, check that its bundled InkDraft connector can connect in your account, not just that Claude can install the bundle. This is an availability check only, not proof that pairing or reading works. If the control is missing or disabled, try the supported web interface, check your account or workspace requirements, or use screenshot upload for a one-off question without pairing. Do not start a new InkDraft Cloud subscription just to troubleshoot a missing provider control. See [ChatGPT availability help](https://help.openai.com/en/articles/20001497-troubleshooting-plugins-and-apps-in-chatgpt) or [Claude connector help](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claudes-capabilities). If you already have InkDraft Cloud, use the restore guidance below instead of purchasing again.

1. [Get InkDraft from the App Store](https://apps.apple.com/us/app/inkdraft/id6814674280) (requires iPadOS 18 or later). If the App Store says InkDraft is unavailable, check [regional availability](https://inkdraft.org/facts) before setting up the connector.
2. Sign in. If the first-run **Connect your agent** screen is still open, tap **Start writing** to enter the notebook. Tap the person/account icon beside InkDraft above the paper to open **Account & connections**, then find **InkDraft Cloud**. The local notebook is free; sync and assistant reads need active Cloud access ($11.99/year in the U.S.; a one-week trial for eligible new subscribers). If Cloud access is already active, do not purchase again. If you have an existing purchase, tap **Restore Purchases**. Otherwise, after checking your intended assistant's availability above, choose the trial or subscription shown for your Apple Account if you want connected reading. You can keep writing locally without Cloud.
3. Open or create a document and write with Apple Pencil or import a PDF. In the editor, tap the **Document** menu (page icon), then check the **Sync** section. Wait for the status to begin with **Synced**; a locally saved or pending status is not confirmation of a cloud update. Only the currently open document is shared.
4. Choose the ChatGPT or Claude listing below, or review the separate developer setup recipes. Each connection is independent.

### Already subscribed but Cloud looks inactive?

1. On the iPad, check **Account & connections** for your InkDraft account and sign-in method. Use that same method and account when connecting ChatGPT or Claude. Switching between Apple, Google, and email can open a different InkDraft account even if the email address looks the same.
2. Separately, check that the iPad uses the [same Apple Account that made the App Store purchase](https://support.apple.com/en-us/108096). That is the App Store billing account; it does not have to be the method you use to sign in to InkDraft.
3. If you have an existing Apple subscription and Cloud still looks inactive on the intended InkDraft account, use **Restore Purchases** in InkDraft instead of starting another subscription. Check Cloud status again, then wait for **Synced** before asking the assistant to read. If restore still fails, see [InkDraft support](https://inkdraft.org/support).

## 2. ChatGPT

1. Open the [InkDraft ChatGPT listing](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457).
2. Choose **Install plugin** in ChatGPT. This adds the connector in ChatGPT, not the iPad app.
3. Sign in with the same InkDraft method and account as your iPad and allow `paper.read`.
4. Start a new chat and ask: *Read my entire InkDraft document.*

If the link opens the general Plugins page instead, use the [Connect page](https://inkdraft.org/connect) in Safari and follow its ChatGPT button. If installed tools are unavailable, start a new chat and select InkDraft with `@`. Seeing the listing does not guarantee you can use its app: availability depends on your ChatGPT plan, workspace, role, region and interface. If Connect says **Disabled by admin**, ask your workspace administrator to enable the app; an InkDraft Cloud subscription will not remove that restriction. See [ChatGPT app availability](https://help.openai.com/en/articles/11487775-connectors-in-chatgpt).

## 3. Claude (claude.ai & Claude apps)

1. Open the [InkDraft standalone Claude connector](https://claude.ai/plugins/id/plugin_01S3AJ3HnycPQKBuhzmQrZrh) ([directory shortcut](https://claude.ai/directory/inkdraft)) and choose **Connect**. If the listing still mentions TestFlight, use the [retail iPad App Store listing](https://apps.apple.com/us/app/inkdraft/id6814674280) where available.
2. Sign in with the same InkDraft method and account as your iPad and allow `paper.read`.
3. Enable InkDraft in your conversation and ask: *Read my entire InkDraft document.*

**Optional Claude plugin bundle:** [InkDraft in Claude's plugin directory](https://claude.ai/plugins/id/1c6fbec7-554b-4e21-84d0-20d15fffc177%40anthropic-plugin-directory) includes the read-only MCP connector, two handwriting skills and read/recheck commands. The bundle requires the same iPad app, active Cloud, matching InkDraft account and synced page. Installing it is not the same as pairing; check the connector's status and finish sign-in if required. If your existing connector already works, do not add another direct MCP entry just to use the guide.

On a Claude Team or Enterprise workspace, if the listing shows **Request** instead of **Connect**, ask your workspace owner to enable InkDraft. If requests are unavailable, check with the owner. Once enabled, follow the normal InkDraft sign-in and conversation steps above. See [Claude’s connector instructions](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities).

## 4. Claude Code

**Using Claude Code in the cloud or on the web?** First finish the [iPad setup above](#1-start-on-your-ipad), then connect InkDraft in [Claude's connector directory](https://claude.ai/directory/inkdraft) using the same InkDraft account and sign-in method as your iPad. The cloud host supplies connectors from your claude.ai account and organization; adding a server on your local computer does not by itself connect a cloud session.

- In a new Claude Code session on the same Claude account and organization, check that InkDraft is available. In interactive terminal sessions, run `/mcp` to inspect its status. If a newly connected account connector is missing, Anthropic documents starting a new session or, where available, using `/reload-plugins` before rechecking. Organization permissions may still limit the connector. See [how connectors reach Claude Code](https://code.claude.com/docs/en/mcp#how-connectors-reach-claude-code).
- If Claude Code says the connector needs sign-in, finish the OAuth flow on the official Claude/InkDraft pages. Do not paste passwords or tokens into the conversation. If Claude Code uses a separate API key or gateway instead of your claude.ai subscription login, the account connector may not load; consult [Anthropic's connector account requirements](https://code.claude.com/docs/en/mcp#use-mcp-servers-from-claude-ai).
- If the connector is available but a read fails, do not keep retrying the same call. Check InkDraft Cloud status, the matching InkDraft account/sign-in method, and the open document's **Synced** state on the iPad. Once the issue is resolved, ask for a complete read of a non-sensitive practice page, then test a changed page in the same session. See [the visual check below](#check-that-a-new-edit-is-visible).

**Local terminal alternative:** If you need an independent local MCP configuration rather than the claude.ai account connector, add the remote endpoint directly:

```bash
claude mcp add --transport http inkdraft https://inkdraft-accounts-565660877538.us-central1.run.app/mcp
```

Then run `/mcp` inside Claude Code to sign in via OAuth. Do not add this local entry on top of an already working claude.ai connection: a duplicate URL may hide the account connector. Both routes require the iPad app, Cloud, and a synced document.

## 5. Codex CLI

Uses InkDraft's shared public OAuth client metadata document (no client secret):

```bash
codex mcp add inkdraft \
  --url https://inkdraft-accounts-565660877538.us-central1.run.app/mcp \
  --oauth-client-id https://inkdraft.org/oauth/codex-client.json
codex mcp login inkdraft --scopes paper.read,offline_access
```

## 6. Legacy Gemini CLI recipe (unverified)

This legacy recipe assumes [supported Gemini CLI model access](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/), which is separate from InkDraft authorization. An end-to-end InkDraft image read in this client is not verified here, and the consumer Gemini app is not supported. If using the recipe, add the following to `~/.gemini/settings.json`, then run `/mcp auth inkdraft` inside Gemini CLI:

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
- **Requirement:** The client must pass MCP `type: "image"` blocks with `image/png` or `image/jpeg` to a vision-capable model. Some large pages arrive as same-dimension JPEGs.

## Check that a new edit is visible

Try this on a practice page rather than on private notes. A blank InkDraft document works; no PDF is required. If you want to test the PDF annotation workflow too, download this [optional one-page practice PDF](practice/inkdraft-first-read-practice.pdf) on your iPad to Files. In InkDraft, open the document navigator, return to **Documents** if necessary, tap **+**, choose **Import PDF**, and select the file. The practice page contains no answers; write your own marks.

**Existing users:** InkDraft syncs the currently open document. Opening or importing this practice document can replace the snapshot shared with already-connected chats. Only do this if you intend to switch the shared document, and reopen your original document and wait for **Synced** when you are done. No purchase or reconnect is needed if you already have active Cloud and a working connector.

1. Write a short label and draw an arrow on the iPad. Check **Document → Sync** and wait for **Synced**.
2. In a chat with InkDraft enabled, ask: *Read my entire InkDraft document. What does my handwritten label say, and which way does the arrow point?* Check that it reads both marks correctly before continuing.
3. Change the label to an unrelated word and reverse the arrow on the iPad. Check **Document → Sync** again and wait for **Synced**, then ask in the **same chat**: *Check the page I just edited. What does the label say now, and which way does the arrow point?* Keep the new marks out of the prompt and don’t upload a screenshot.

The new label and arrow direction are the check. A connected badge or revision number alone doesn’t show that the assistant read the new ink. You can write the practice page for free; syncing it for a connected assistant requires InkDraft Cloud.

## App Store links by region

**InkDraft for iPad** has Apple App Store ID `6814674280` in every supported storefront. Select the link matching your Apple Account storefront, not just the language of your question. If you do not know the region, [Apple's country-unspecified listing](https://apps.apple.com/app/inkdraft/id6814674280) still identifies InkDraft by the same app ID; it may display the U.S. storefront in a web browser. The links below returned the same iPad app ID in Apple's public regional catalog on December 29, 2026; this does not guarantee availability for an individual account or in every country. You do not need to change the region of your Apple Account to use a translated guide. The app interface is currently English; these guides explain setup in other languages.

| Apple storefront | Retail iPad app | Setup guide |
|---|---|---|
| United States (US) | [InkDraft for iPad](https://apps.apple.com/us/app/inkdraft/id6814674280) | [English](https://inkdraft.org/connect) |
| Japan (JP) | [InkDraft for iPad](https://apps.apple.com/jp/app/inkdraft/id6814674280) | [日本語](guides/ipad-handwriting-ai-ja.md) |
| Mexico (MX) | [InkDraft for iPad](https://apps.apple.com/mx/app/inkdraft/id6814674280) | [Español](guides/ipad-handwriting-ai-es.md) |
| Switzerland (CH) | [InkDraft for iPad](https://apps.apple.com/ch/app/inkdraft/id6814674280) | [Deutsch](guides/ipad-handwriting-ai-de.md) |
| South Korea (KR) | [InkDraft for iPad](https://apps.apple.com/kr/app/inkdraft/id6814674280) | [한국어](guides/ipad-handwriting-ai-ko.md) |
| Brazil (BR) | [InkDraft for iPad](https://apps.apple.com/br/app/inkdraft/id6814674280) | [Português (Brasil)](guides/ipad-handwriting-ai-pt-br.md) |
| Canada (CA) | [InkDraft for iPad](https://apps.apple.com/ca/app/inkdraft/id6814674280) | [Français (Canada)](guides/ipad-handwriting-ai-fr-ca.md) |
| Taiwan (TW) | [InkDraft for iPad](https://apps.apple.com/tw/app/inkdraft/id6814674280) | [繁體中文](guides/ipad-handwriting-ai-zh-tw.md) |
| Indonesia (ID) | [InkDraft for iPad](https://apps.apple.com/id/app/inkdraft/id6814674280) | [Bahasa Indonesia](guides/ipad-handwriting-ai-id.md) |
| Türkiye (TR) | [InkDraft for iPad](https://apps.apple.com/tr/app/inkdraft/id6814674280) | [Türkçe](guides/ipad-handwriting-ai-tr.md) |
| Vietnam (VN) | [InkDraft for iPad](https://apps.apple.com/vn/app/inkdraft/id6814674280) | [Tiếng Việt](guides/ipad-handwriting-ai-vi.md) |
| India (IN) | [InkDraft for iPad](https://apps.apple.com/in/app/inkdraft/id6814674280) | [हिंदी](guides/ipad-handwriting-ai-hi.md) |
| Thailand (TH) | [InkDraft for iPad](https://apps.apple.com/th/app/inkdraft/id6814674280) | [ภาษาไทย](guides/ipad-handwriting-ai-th.md) |
| Philippines (PH) | [InkDraft for iPad](https://apps.apple.com/ph/app/inkdraft/id6814674280) | [Filipino](guides/ipad-handwriting-ai-fil-ph.md) |

## Troubleshooting

**Connected, but there’s nothing to read yet?** Adding the connector doesn’t send a document. Start in the [InkDraft iPad app](https://apps.apple.com/us/app/inkdraft/id6814674280). In **Account & connections**, activate InkDraft Cloud or restore your existing purchase. Open a document and check **Document → Sync** for **Synced**. Back in the chat, use the same InkDraft sign-in method and account and ask: *Read my entire InkDraft document.* There’s no need to add the connector again if it’s already connected to the right account.

- If the assistant sees an empty or outdated document, ask it to check its InkDraft profile. On iPad, check your account and sign-in method in **Account & connections**, then open **Document → Sync** to confirm the correct document shows **Synced**. If the account matches but the page still looks stale, ask for a full read in the same chat. Don’t post your account identifier or paper content to troubleshoot a connection.
- If a multi-page read stops early, ask: *Read every page of my current InkDraft document, continue through all returned batches, and tell me how many pages you actually received.* InkDraft returns at most four page images per batch, sometimes fewer for large pages. A full read is complete only when the final batch reports `complete: true` and `nextCursor: null`. If the document changes during a read (`revision_conflict`), wait for **Synced** and ask the assistant to discard the partial read and restart without a cursor. Do not combine pages from different revisions. If the read still fails after checking the account, Cloud access and sync status, ask the assistant to identify the pages it actually received; you can request selected pages instead, but that is not a full-document read. Avoid repeated calls that keep failing.
- An unauthenticated request to `/mcp` returns HTTP 401 with a `WWW-Authenticate` challenge; that is expected.
