import { useEffect, useRef, useState } from 'react';
import {
  RichTextEditorUIComponent,
  basicExtension,
  alignmentExtension,
  fontColorExtension,
  backgroundColorExtension,
  clearFormatExtension,
  checklistExtension,
  indentOutdentExtension,
  codeBlockExtension,
  imageExtension,
  tableExtension,
  slashCommandExtension,
  emojiExtension,
  calloutExtension,
  collapsibleExtension,
  pasteCleanupExtension,
  importExportExtension,
  findReplaceExtension,
  mentionExtension,
  counterExtension,
  collaborationExtension,
  commentsExtension,
  trackChangesExtension,
  versionHistoryExtension,
  IndexedDbVersionHistoryStorage,
  type ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { Y, provider, fragment, synced, claimSeed, currentUser, DOCUMENT_ID, OWNER_ID } from './collaboration';
import { TEAM } from './team';
import { SEED_HTML } from './seed';
import './App.css';

// Set once: the editor reads `extensions` only when it is created.
// The extensions are listed one by one instead of `standardExtension`, so the editor loads only what this
// screen uses. `standardExtension` always includes `resizeExtension` (the drag handle in the bottom corner),
// and this sample keeps the editor at a fixed height.
const extensions = [
  basicExtension,
  alignmentExtension,
  fontColorExtension,
  backgroundColorExtension,
  clearFormatExtension,
  checklistExtension,
  indentOutdentExtension,
  codeBlockExtension,
  imageExtension,
  tableExtension,
  slashCommandExtension,
  // The slash menu lists emoji, callouts and collapsible blocks, so load them too.
  emojiExtension,
  calloutExtension,
  collapsibleExtension,
  pasteCleanupExtension,
  importExportExtension,
  findReplaceExtension,
  mentionExtension,
  counterExtension,
  collaborationExtension,
  commentsExtension,
  trackChangesExtension,
  versionHistoryExtension
];

const toolbarItems: ToolbarSettingsModel['items'] = [
  'AddComment', 'ViewComments', '|', 'VersionHistory', 'TrackChanges', '|', 'FindReplace', '|',
  'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', '|', 'Formats', 'Alignment', '|',
  'BulletFormatList', 'NumberFormatList', 'Checklist', '|', 'Link', 'Image', 'Table', '|', 'Import', 'Export'
];

// Inline toolbar: pops up next to selected text for quick formatting and commenting.
const quickTextItems: ToolbarSettingsModel['items'] = [
  'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|',
  'FontColor', 'BackgroundColor', '|', 'Link', '|', 'ClearFormat', '|', 'AddComment'
];

// Versions are kept in this browser's IndexedDB. Use RemoteVersionHistoryStorage to share them across users.
const versionStorage = new IndexedDbVersionHistoryStorage('team-review-versions');

// Syncfusion's public demo conversion service. Host your own for production.
const SERVICE = 'https://ej2services.syncfusion.com/js/release/api/RichTextEditor';

const isOwner = currentUser.id === OWNER_ID;

function App() {
  const editorRef = useRef<RichTextEditorUIComponent | null>(null);
  const [ready, setReady] = useState(false);
  const [shareMessage, setShareMessage] = useState('');
  const [status, setStatus] = useState<'connecting' | 'connected' | 'disconnected'>(
    provider.wsconnected ? 'connected' : 'connecting'
  );

  useEffect(() => {
    const onStatus = (event: { status: 'connecting' | 'connected' | 'disconnected' }) => setStatus(event.status);
    provider.on('status', onStatus);
    // The socket may connect before this effect runs, so read the current state too.
    setStatus(provider.wsconnected ? 'connected' : provider.wsconnecting ? 'connecting' : 'disconnected');
    synced.then(() => setReady(true));
    return () => provider.off('status', onStatus);
  }, []);

  // Copies the document link (without ?user=) so a teammate can open the same shared document.
  const onShare = async () => {
    const link = `${window.location.origin}${window.location.pathname}`;
    try {
      await navigator.clipboard.writeText(link);
      setShareMessage('Link copied. Add ?user=priya, marco or lena to choose a name.');
    } catch {
      window.prompt('Copy this link and share it with your teammates:', link);
      setShareMessage('');
    }
    window.setTimeout(() => setShareMessage(''), 4000);
  };

  // The shared Yjs document is the source of truth. The first person in an empty document writes the starter content.
  const onCreated = () => {
    const editor = editorRef.current;
    if (editor && claimSeed()) {
      // With collaboration on, the shared fragment is the document, so insert through a command (it syncs to everyone).
      void editor.commands().insertContent().content(SEED_HTML).apply();
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <span className="e-icons e-description app-doc-icon" aria-hidden="true"></span>
        <div>
          <div className="app-breadcrumb">Product / Specs</div>
          <h1 className="app-title">Offline mode – product spec</h1>
        </div>
        <span className="app-badge">In review</span>
        <span className={`app-status app-status-${status}`}>
          <span className="app-status-dot" aria-hidden="true"></span>
          {status === 'connected' ? 'Connected' : status === 'connecting' ? 'Connecting…' : 'Offline, changes will sync later'}
        </span>
        <div className="app-actions">
          <span className="app-you">
            You are <strong style={{ color: currentUser.color }}>{currentUser.name}</strong>
            {isOwner ? ' (owner)' : ''}
          </span>
          <nav className="app-switch" aria-label="Open as another teammate">
            {TEAM.filter((m) => m.id !== currentUser.id).map((member) => (
              <a key={member.id} href={`?user=${member.id}`} target="_blank" rel="noreferrer" title={`Open a new tab as ${member.name}`}>
                {member.name}
              </a>
            ))}
          </nav>
          <button className="e-control e-btn e-lib e-primary" type="button" onClick={onShare}>Share</button>
          <span className="app-share-message" role="status" aria-live="polite">{shareMessage}</span>
        </div>
      </header>

      <main className="app-main">
        {!ready ? (
          <div className="app-loading" role="status">
            Connecting to the sync server. Run <code>npm run dev</code> so the Yjs server on port 1234 is running.
          </div>
        ) : (
          <RichTextEditorUIComponent
            ref={editorRef}
            extensions={extensions}
            height={720}
            placeholder="Start writing the spec…"
            toolbarSettings={{ items: toolbarItems }}
            quickToolbarSettings={{ enable: true, text: quickTextItems }}
            created={onCreated}
            collaborationSettings={{
              yjs: Y,
              fragment,
              awareness: provider.awareness,
              synced,
              cursor: { user: currentUser },
              avatarPosition: 'Right',
              maxVisibleUsers: 4,
              comments: true
            }}
            commentSettings={{
              user: currentUser,
              documentId: DOCUMENT_ID,
              orphanPolicy: 'resolve',
              canPerform: (action, actor) => action !== 'delete' || actor.id === OWNER_ID,
              commentChange: (args) => console.info('[comments]', args.action, args.threadId)
            }}
            trackChangesSettings={{
              user: currentUser,
              canResolve: () => isOwner,
              changeResolved: (args) => console.info('[track changes] resolved', args)
            }}
            versionHistorySettings={{
              storage: versionStorage,
              documentId: DOCUMENT_ID,
              user: currentUser,
              backupBeforeRestore: true
            }}
            mentionSettings={{
              dataSource: TEAM.map((m) => ({ id: m.id, name: m.name, color: m.color })),
              fields: { text: 'name', value: 'id', color: 'color' }
            }}
            importExportSettings={{
              importWord: { serviceUrl: `${SERVICE}/ImportFromWord` },
              exportWord: { serviceUrl: `${SERVICE}/ExportToDocx`, fileName: 'offline-mode-spec.docx' },
              exportPDF: { serviceUrl: `${SERVICE}/ExportToPdf`, fileName: 'offline-mode-spec.pdf' },
              exportHTML: { fileName: 'offline-mode-spec.html' },
              exportMarkdown: { fileName: 'offline-mode-spec.md' }
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;
