// Page "/": the client page with its license and version status.

import type { PageStatus } from '../status/types.ts';

export function HomePage({ status }: { status: PageStatus }) {
  const { license, update, version } = status;
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640, margin: '48px auto', padding: '0 16px' }}>
      <h1>This is client page.</h1>
      <p>Version {version}</p>
      <ul>
        <li>License: {license.message}</li>
        <li>Updates: {update ? update.message : 'The version check is not available.'}</li>
      </ul>
    </main>
  );
}
