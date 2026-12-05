// Shown instead of the app when the license was not valid at build time.

export function LicenseRequired({ message }: { message: string }) {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640, margin: '48px auto', padding: '0 16px' }}>
      <h1>License required</h1>
      <p>{message}</p>
    </main>
  );
}
