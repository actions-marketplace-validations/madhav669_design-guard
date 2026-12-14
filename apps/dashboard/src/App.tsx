import { useEffect, useState } from 'react';
import { FRAMEWORK_SAMPLES, type FrameworkId } from './samples';

interface Diagnostic {
  ruleId: string;
  category: string;
  severity: 'error' | 'warning' | 'info';
  framework: FrameworkId;
  message: string;
  suggestion?: string;
  span: { line: number; column: number };
}

interface RegistryData {
  tokens: {
    colors: Record<string, string>;
    spacing: Record<string, string>;
    radii: Record<string, string>;
    typography: Record<string, string>;
  };
  components: Array<{
    name: string;
    description: string;
    frameworks: string[];
    deprecatedProps?: Record<string, string>;
  }>;
}

type TabId = 'playground' | 'registry' | 'generator';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('playground');
  const [theme, setTheme] = useState<'auto' | 'light' | 'dark'>('auto');
  const [selectedFramework, setSelectedFramework] = useState<FrameworkId>('nextjs');
  const [filePath, setFilePath] = useState(FRAMEWORK_SAMPLES[0].filePath);
  const [code, setCode] = useState(FRAMEWORK_SAMPLES[0].code);
  const [toVersion, setToVersion] = useState(FRAMEWORK_SAMPLES[0].toVersion);
  const [fromVersion, setFromVersion] = useState(FRAMEWORK_SAMPLES[0].fromVersion);

  const [diagnostics, setDiagnostics] = useState<Diagnostic[]>([]);
  const [migratedCode, setMigratedCode] = useState('');
  const [patchCount, setPatchCount] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [registry, setRegistry] = useState<RegistryData | null>(null);

  const [genName, setGenName] = useState('PricingCard');
  const [genFramework, setGenFramework] = useState<FrameworkId>('react');
  const [genDesc, setGenDesc] = useState('A responsive pricing card using design tokens.');
  const [genResult, setGenResult] = useState<{
    code: string;
    autoFixedCount: number;
    remainingDiagnostics: Diagnostic[];
  } | null>(null);

  useEffect(() => {
    document.documentElement.style.colorScheme = theme === 'auto' ? 'light dark' : theme;
  }, [theme]);

  useEffect(() => {
    fetch('/api/registry')
      .then((r) => r.json())
      .then((data: RegistryData) => setRegistry(data))
      .catch(() => {
        // Standalone dev mode without API server running
      });
  }, []);

  function selectSample(fw: FrameworkId) {
    const sample = FRAMEWORK_SAMPLES.find((s) => s.id === fw) ?? FRAMEWORK_SAMPLES[0];
    setSelectedFramework(sample.id);
    setFilePath(sample.filePath);
    setCode(sample.code);
    setFromVersion(sample.fromVersion);
    setToVersion(sample.toVersion);
    setDiagnostics([]);
    setMigratedCode('');
    setPatchCount(null);
    setErrorMsg(null);
  }

  async function runCheck() {
    setBusy(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filePath, code, framework: selectedFramework }),
      });
      const data = await res.json();
      setDiagnostics(data?.diagnostics ?? []);
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : 'Failed to reach /api/check');
    } finally {
      setBusy(false);
    }
  }

  async function runMigrate() {
    setBusy(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/migrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filePath,
          code,
          framework: selectedFramework,
          fromVersion,
          toVersion,
        }),
      });
      const data = await res.json();
      setDiagnostics(data?.diagnostics ?? []);
      setMigratedCode(data?.updatedContent ?? code);
      setPatchCount(data?.appliedPatches?.length ?? 0);
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : 'Failed to reach /api/migrate');
    } finally {
      setBusy(false);
    }
  }

  async function runGenerate() {
    setBusy(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: genName,
          framework: genFramework,
          description: genDesc,
        }),
      });
      const data = await res.json();
      setGenResult(data);
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : 'Failed to reach /api/generate');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-badge">DG</div>
          <div>
            <h1>Design Guard Studio</h1>
            <p>Multi-framework AST Governance, Migration Codemods & MCP Registry</p>
          </div>
        </div>
        <div className="controls-row">
          <label htmlFor="theme-select" className="muted">
            Theme
          </label>
          <select
            id="theme-select"
            value={theme}
            onChange={(e) => setTheme(e.target.value as 'auto' | 'light' | 'dark')}
          >
            <option value="auto">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
      </header>

      <div className="tablist" role="tablist" aria-label="Design Guard views">
        <button
          type="button"
          role="tab"
          id="tab-playground"
          aria-selected={activeTab === 'playground'}
          onClick={() => setActiveTab('playground')}
        >
          AST Playground & Migrator
        </button>
        <button
          type="button"
          role="tab"
          id="tab-registry"
          aria-selected={activeTab === 'registry'}
          onClick={() => setActiveTab('registry')}
        >
          Token & Component Registry
        </button>
        <button
          type="button"
          role="tab"
          id="tab-generator"
          aria-selected={activeTab === 'generator'}
          onClick={() => setActiveTab('generator')}
        >
          Constrained AI Generator
        </button>
      </div>

      {errorMsg && (
        <div className="card" style={{ borderColor: 'var(--error)', marginBottom: 16 }}>
          <span className="badge badge-error">Error</span> {errorMsg}
        </div>
      )}

      <section
        role="tabpanel"
        aria-labelledby="tab-playground"
        hidden={activeTab !== 'playground'}
      >
        <div className="panel-inner">
          <div className="toolbar">
            <label htmlFor="fw-select" className="muted">
              Framework
            </label>
            <select
              id="fw-select"
              value={selectedFramework}
              onChange={(e) => selectSample(e.target.value as FrameworkId)}
            >
              {FRAMEWORK_SAMPLES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>

            <label htmlFor="target-ver" className="muted">
              Target
            </label>
            <input
              id="target-ver"
              type="text"
              value={toVersion}
              onChange={(e) => setToVersion(e.target.value)}
              style={{ width: 100 }}
            />

            <button type="button" className="btn" onClick={runCheck} disabled={busy}>
              Check AST
            </button>
            <button type="button" className="btn btn-primary" onClick={runMigrate} disabled={busy}>
              Migrate & Auto-Fix
            </button>

            {patchCount !== null && (
              <span className="badge badge-success">{patchCount} patch(es) applied</span>
            )}
          </div>

          <div className="split-grid">
            <div className="card">
              <h2>Source ({filePath})</h2>
              <textarea
                aria-label="Source code editor"
                className="code-area"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>

            <div className="card">
              <h2>Migrated Output</h2>
              <pre className="code-pre">
                {migratedCode || 'Click "Migrate & Auto-Fix" to preview deterministic AST codemods.'}
              </pre>
            </div>
          </div>

          <div className="card">
            <h2 id="diag-caption">AST Diagnostics ({diagnostics.length})</h2>
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="diag-caption"
              className="table-wrapper"
            >
              <table>
                <thead>
                  <tr>
                    <th scope="col">Severity</th>
                    <th scope="col">Rule</th>
                    <th scope="col">Location</th>
                    <th scope="col">Message</th>
                  </tr>
                </thead>
                <tbody>
                  {diagnostics.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="muted">
                        No diagnostics yet. Run "Check AST" or "Migrate & Auto-Fix".
                      </td>
                    </tr>
                  ) : (
                    diagnostics.map((d, i) => (
                      <tr key={`${d.ruleId}-${i}`}>
                        <td>
                          <span className={`badge badge-${d.severity}`}>{d.severity}</span>
                        </td>
                        <td>
                          <code>{d.ruleId}</code>
                        </td>
                        <td>
                          L{d.span.line}:{d.span.column}
                        </td>
                        <td>{d.message}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section
        role="tabpanel"
        aria-labelledby="tab-registry"
        hidden={activeTab !== 'registry'}
      >
        <div className="panel-inner">
          <div className="card">
            <h2>Color Tokens</h2>
            <div className="token-grid">
              {registry
                ? Object.entries(registry.tokens.colors).map(([name, val]) => (
                    <div key={name} className="token-chip">
                      <span className="swatch" style={{ background: val }} />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.84rem' }}>{name}</div>
                        <div className="muted">{val}</div>
                      </div>
                    </div>
                  ))
                : <p className="muted">Start the API server (`design-guard ui`) to load live tokens.</p>}
            </div>
          </div>

          <div className="card">
            <h2 id="comp-caption">Approved Component Registry</h2>
            <div tabIndex={0} role="region" aria-labelledby="comp-caption" className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Component</th>
                    <th scope="col">Description</th>
                    <th scope="col">Deprecated Props</th>
                    <th scope="col">Frameworks</th>
                  </tr>
                </thead>
                <tbody>
                  {(registry?.components ?? []).map((c) => (
                    <tr key={c.name}>
                      <th>{c.name}</th>
                      <td>{c.description}</td>
                      <td>
                        <code>{JSON.stringify(c.deprecatedProps ?? {})}</code>
                      </td>
                      <td>{c.frameworks.join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section
        role="tabpanel"
        aria-labelledby="tab-generator"
        hidden={activeTab !== 'generator'}
      >
        <div className="panel-inner">
          <div className="toolbar">
            <input
              type="text"
              aria-label="Component Name"
              value={genName}
              onChange={(e) => setGenName(e.target.value)}
              placeholder="ComponentName"
            />
            <select
              aria-label="Target Framework"
              value={genFramework}
              onChange={(e) => setGenFramework(e.target.value as FrameworkId)}
            >
              {FRAMEWORK_SAMPLES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id}
                </option>
              ))}
            </select>
            <input
              type="text"
              aria-label="Component Description"
              value={genDesc}
              onChange={(e) => setGenDesc(e.target.value)}
              style={{ flex: 1, minWidth: 220 }}
            />
            <button type="button" className="btn btn-primary" onClick={runGenerate} disabled={busy}>
              Generate & Guard
            </button>
          </div>

          <div className="card">
            <h2>
              Guarded Component Output{' '}
              {genResult && (
                <span className="badge badge-success">
                  {genResult.autoFixedCount} auto-fix(es), {genResult.remainingDiagnostics.length} remaining
                </span>
              )}
            </h2>
            <pre className="code-pre">
              {genResult?.code ?? 'Click "Generate & Guard" to create a token-compliant component.'}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
