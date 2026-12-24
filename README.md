# Team document review with the React Modern Rich Text Editor

A runnable React + Vite sample of a real-time document review screen built with the Syncfusion® React Modern Rich Text Editor and Yjs. It is the companion project for the blog post *Build a real-time document review app in React with the Modern Rich Text Editor*.

![Team document review sample](./screenshot.png)

## What it shows

| Feature | Extension | Settings |
| --- | --- | --- |
| Real-time co-editing, live cursors, collaborator bar | `collaborationExtension` | `collaborationSettings` |
| Inline comments shared through the Yjs document | `commentsExtension` | `commentSettings`, `collaborationSettings.comments` |
| Track changes with accept and reject | `trackChangesExtension` | `trackChangesSettings` |
| Version history with view and restore | `versionHistoryExtension` | `versionHistorySettings` |
| Formatting, tables, find and replace, import and export, mentions | `standardExtension` | `importExportSettings`, `mentionSettings` |

## Requirements

- Node.js 24.13.0 or later
- `@syncfusion/ej2-react-richtexteditor-ui` 36.1.1 or later (this sample uses 36.1.30)

## Run it

```bash
npm install
npm run dev
```

`npm run dev` starts two processes:

- `sync`: a local Yjs WebSocket server on `ws://localhost:1234` (from the `y-websocket` package)
- `web`: the Vite dev server on `http://localhost:5173`

Open `http://localhost:5173`, then use the **Open as** links in the header to open more tabs as Priya, Marco or Lena. Type in one tab and watch the others update. Select text and click **Add comment** to start a thread that every tab sees.

You can also pick a user directly: `http://localhost:5173/?user=priya`.

## Try the review workflow

1. **Co-edit:** type in two tabs at once. Each tab shows the other person's named cursor and avatar.
2. **Comment:** select a sentence, click **Add comment** and post a note. Reply or resolve it from the Comments panel (**View comments**).
3. **Track changes:** turn on tracking from the **Track changes** menu, edit as Priya, then accept or reject as Anika. Only Anika (the owner) can resolve changes or delete comment threads.
4. **Version history:** open **Version history** to see automatic snapshots and restore an earlier one.
5. **Export:** use **Export** to download the spec as Word, PDF, HTML or Markdown.

## Project structure

```
src/
  App.tsx            The editor, its extensions and every review setting
  collaboration.ts   Y.Doc, WebSocket provider, current user and starter-content guard
  team.ts            The sample reviewers
  seed.ts            Starter content written by the first person to open the empty document
  App.css            Theme imports and page layout
```

## Notes for production

- **Sync server:** the local `y-websocket` server keeps documents in memory, so content and comments reset when it restarts. Use a persistent Yjs backend in production and check document access before a client connects. Set `VITE_SYNC_URL` to point the app at it.
- **Version history:** this sample stores versions in each browser's IndexedDB (`IndexedDbVersionHistoryStorage`), so each person sees their own list. Use `RemoteVersionHistoryStorage` to share versions across the team.
- **Word and PDF:** import and export call Syncfusion's public demo service. Host the conversion service yourself for production.
- **Avatar styles:** the collaborator bar uses the Avatar styles, which `richtexteditor-ui/index.css` does not include, so `App.css` imports `avatar/index.css` as well.
- **License:** copy `.env.example` to `.env.local` and set `VITE_SYNCFUSION_LICENSE` to remove the trial banner.

## Resources

- [Getting started with the React Modern Rich Text Editor](https://help.syncfusion.com/rich-text-editor-sdk/react/rich-text-editor-ui/getting-started)
- [Extensions](https://help.syncfusion.com/rich-text-editor-sdk/react/rich-text-editor-ui/extensions)
- [Yjs documentation](https://docs.yjs.dev/)
