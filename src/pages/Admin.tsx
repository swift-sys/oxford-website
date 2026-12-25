import { LockKeyhole, ShieldCheck } from "lucide-react";

import "../styles/admin.css";

export default function Admin() {
  return (
    <main className="admin-shell">
      <header className="admin-topbar">
        <a className="admin-brand" href="/" aria-label="Central London home">
          <span className="admin-brand-icon">
            <ShieldCheck size={22} />
          </span>

          <span>
            <strong>Central London</strong>
            <small>Admin Console</small>
          </span>
        </a>

        <div className="admin-auth-status">
          <span className="status-dot" />
          <LockKeyhole size={15} />
          <span>Protected session</span>
        </div>
      </header>

      <div className="admin-content">
        <section className="admin-panel">
          <h2>Admin console</h2>
          <p>VPN detection and IP allowlist controls have been removed.</p>
        </section>
      </div>
    </main>
  );
}
