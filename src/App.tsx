// Picks the page: the app with a valid license, the license notice without.

import { pageStatus } from './status/types.ts';
import { HomePage } from './views/HomePage.tsx';
import { LicenseRequired } from './views/LicenseRequired.tsx';

export function App() {
  return pageStatus.license.valid ? <HomePage status={pageStatus} /> : <LicenseRequired message={pageStatus.license.message} />;
}
