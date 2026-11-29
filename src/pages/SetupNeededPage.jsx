// Shown to developers when .env.local is missing. Not translated on purpose (only the team sees it).
// Owner: Thinh
export default function SetupNeededPage() {
  return (
    <main className="container main">
      <article className="card prose setup-card">
        <h1>VeNTHU needs Firebase settings</h1>
        <p>The app could not find your Firebase keys. To fix it:</p>
        <ol>
          <li>Copy <code>.env.example</code> to a new file called <code>.env.local</code> (in the project root, next to <code>package.json</code>).</li>
          <li>Open Firebase console → Project settings → General → Your apps → your Web app.</li>
          <li>Copy each value from <code>firebaseConfig</code> into <code>.env.local</code>.</li>
          <li>Stop the dev server (<kbd>Ctrl</kbd>+<kbd>C</kbd>) and run <code>npm run dev</code> again.</li>
        </ol>
        <p>Deploying to Vercel? Add the same six <code>VITE_FIREBASE_…</code> variables under Project → Settings → Environment Variables, then redeploy.</p>
      </article>
    </main>
  );
}
