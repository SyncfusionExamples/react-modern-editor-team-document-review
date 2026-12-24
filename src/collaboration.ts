import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';
import { TEAM, type TeamMember } from './team';

/** The shared document id. Also the Yjs room, the comments key and the version history key. */
export const DOCUMENT_ID = 'offline-mode-spec';

/** The document owner. Only the owner can delete comment threads and accept or reject changes. */
export const OWNER_ID = 'anika';

const SYNC_URL: string = import.meta.env.VITE_SYNC_URL || 'ws://localhost:1234';

/**
 * Picks the current user from `?user=<id>`, so you can open the app in several tabs as different people.
 * Without the parameter, each tab gets the next teammate in turn.
 */
function pickUser(): TeamMember {
  const requested = new URLSearchParams(window.location.search).get('user');
  const match = TEAM.find((member) => member.id === requested);
  if (match) {
    return match;
  }
  const key = 'team-review-next-user';
  const index = Number(window.localStorage.getItem(key) || '0') % TEAM.length;
  window.localStorage.setItem(key, String(index + 1));
  return TEAM[index];
}

export const currentUser: TeamMember = pickUser();

// Create the Yjs objects once, outside React, so re-renders never create a second document.
export const ydoc = new Y.Doc();
export const provider = new WebsocketProvider(SYNC_URL, DOCUMENT_ID, ydoc);
export const fragment = ydoc.getXmlFragment('prosemirror');

/** Resolves after the first sync with the server, so the editor starts from the shared state. */
export const synced: Promise<void> = new Promise((resolve) => {
  if (provider.synced) {
    resolve();
  } else {
    provider.once('sync', () => resolve());
  }
});

/**
 * Claims the right to write the starter content. Only the first client to open an empty document
 * gets `true`, so two tabs opened at the same time do not both insert it.
 */
export function claimSeed(): boolean {
  const meta = ydoc.getMap<string>('meta');
  if (fragment.length > 0 || meta.get('seededBy')) {
    return false;
  }
  meta.set('seededBy', String(ydoc.clientID));
  return meta.get('seededBy') === String(ydoc.clientID);
}

export { Y };
