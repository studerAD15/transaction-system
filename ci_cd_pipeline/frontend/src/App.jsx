import { useMemo } from 'react';

const APP_NAME = 'React CI/CD Frontend';

export default function App() {
  const buildDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  return (
    <main className="layout">
      <section className="card">
        <h1>{APP_NAME}</h1>
        <p>
          This frontend is validated in CI and containerized for CD through GitHub
          Actions.
        </p>
        <ul>
          <li>Automated tests run on pull requests.</li>
          <li>Images are tagged with latest and commit SHA.</li>
          <li>Deployment notifications are posted to Slack.</li>
        </ul>
        <small data-testid="build-date">Build date: {buildDate}</small>
      </section>
    </main>
  );
}