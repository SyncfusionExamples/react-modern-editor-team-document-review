/** Starter content, written once by the first person to open the empty shared document. */
export const SEED_HTML: string = `
<h1>Offline mode</h1>
<p>Owner: Product team · Target release: [VERSION]</p>
<h2>Problem</h2>
<p>Field teams lose work when the connection drops. Drafts must be saved locally and synced when the device is back online, without the user doing anything.</p>
<h2>Goals</h2>
<ul>
  <li><p>Edit documents with no network connection.</p></li>
  <li><p>Sync changes automatically and resolve conflicts.</p></li>
  <li><p>Show a clear status when the user is offline.</p></li>
</ul>
<h2>Requirements</h2>
<table>
  <thead><tr><th>Requirement</th><th>Priority</th><th>Owner</th></tr></thead>
  <tbody>
    <tr><td>Local draft storage</td><td>Must</td><td>Engineering</td></tr>
    <tr><td>Conflict resolution UI</td><td>Should</td><td>Design</td></tr>
  </tbody>
</table>
<h2>Open questions</h2>
<p>How long should offline drafts be kept before we ask the user to sync?</p>
`.replace(/>\s+</g, '><').trim();
