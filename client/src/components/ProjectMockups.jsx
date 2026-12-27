import { useState } from 'react';
import {
  Mail,
  Search,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Download,
  Cpu,
  Boxes,
  ShoppingCart,
  Database,
  AlertTriangle,
} from 'lucide-react';

const PERPLEXITY_MODES = {
  search: {
    label: 'Tavily Web Search',
    query: 'Summarize recent LangChain tool-calling patterns and email me the brief.',
    modelBadge: 'Mistral AI (Primary) -> Gemini (Fallback Ready)',
    toolCall: 'tavily_search("langchain dynamic tool calling 2026")',
    summary:
      'Retrieved 4 live web sources. Synthesizing structured comparison of bindTools(), schema validation, and deterministic fallback routing.',
    emailCard: {
      to: 'research-recipient@example.com',
      subject: 'Briefing: LangChain Tool-Calling Patterns',
      status: 'Dispatched via Gmail OAuth 2.0 (Markdown -> Styled HTML)',
    },
  },
  failover: {
    label: 'Model Failover',
    query: 'Draft release notes from live docs and send summary.',
    modelBadge: 'Rate Limit Detected -> Switched to Google Gemini',
    toolCall: 'fallback_router(primary="open-mistral-7b", backup="gemini-2.5-flash-lite")',
    summary:
      'Primary provider returned 429 rate limit. Automatically switched context window to Google Gemini without interrupting user session.',
    emailCard: {
      to: 'team-updates@example.com',
      subject: 'Briefing: Release Notes Summary',
      status: 'Queued & Verified (JWT HTTP-Only Session)',
    },
  },
};

export function PerplexityMockup() {
  const [mode, setMode] = useState('search');
  const active = PERPLEXITY_MODES[mode];

  return (
    <div
      className="architect-border border border-[var(--border-subtle)] bg-[var(--bg-primary)]"
      aria-label="Interactive UI preview mockup for AI-Powered Web Search and Email Assistant"
    >
      {/* Mockup header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-primary)] uppercase">
            INTERFACE PREVIEW // LANGCHAIN AGENT WORKSPACE
          </span>
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label="Preview scenario">
          {Object.entries(PERPLEXITY_MODES).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              aria-pressed={mode === key}
              className={`font-mono-tech min-h-8 cursor-pointer border px-2.5 py-1 text-[11px] uppercase transition-colors ${
                mode === key
                  ? 'border-[var(--accent)] bg-[var(--accent-fill)] text-[var(--accent-ink)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Simulated application layout */}
      <div className="grid lg:grid-cols-12">
        {/* Sidebar preview */}
        <div className="hidden border-r border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 p-4 lg:col-span-4 lg:block">
          <div className="font-mono-tech mb-3 flex items-center justify-between text-[11px] text-[var(--text-secondary)] uppercase">
            <span>User History</span>
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <div className="border border-[var(--accent)]/60 bg-[var(--bg-primary)] p-2.5 text-xs text-[var(--text-primary)]">
              LangChain Tool Calling Brief
            </div>
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-2.5 text-xs text-[var(--text-secondary)]">
              OAuth 2.0 Refresh Token Flow
            </div>
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-2.5 text-xs text-[var(--text-secondary)]">
              Express 5 Cookie Auth Audit
            </div>
          </div>
          <div className="font-mono-tech mt-6 border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-secondary)]">
            AUTH: HTTP-Only JWT • User-Scoped
          </div>
        </div>

        {/* Chat stream preview */}
        <div className="space-y-4 p-4 sm:p-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
            <span className="font-mono-tech text-[11px] text-[var(--accent)] uppercase">
              {active.modelBadge}
            </span>
            <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
              MOCKUP VIEW
            </span>
          </div>

          <div className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 text-xs text-[var(--text-primary)]">
            <span className="font-mono-tech mr-2 text-[var(--text-secondary)]">USER:</span>
            {active.query}
          </div>

          <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3">
            <div className="font-mono-tech flex items-center gap-2 text-[11px] text-[var(--accent)]">
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="break-all">{active.toolCall}</span>
            </div>
            <p className="mt-2 mb-0 text-xs leading-relaxed text-[var(--text-secondary)]">
              {active.summary}
            </p>
          </div>

          {/* Email status card */}
          <div className="border border-[var(--accent)]/50 bg-[var(--bg-secondary)] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span className="font-mono-tech text-xs font-medium text-[var(--text-primary)]">
                  {active.emailCard.subject}
                </span>
              </div>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            </div>
            <p className="font-mono-tech mt-1.5 mb-0 text-[11px] text-[var(--text-secondary)]">
              TO: {active.emailCard.to} • {active.emailCard.status}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const EXPENSEX_VIEWS = {
  monthly: {
    label: 'Monthly View',
    budgetLabel: 'Sample Budget Target',
    budgetUtilization: 78,
    thresholdNote: '75% threshold crossed — caution indicator active',
    bars: [
      { label: 'W1', pct: 48 },
      { label: 'W2', pct: 64 },
      { label: 'W3', pct: 78 },
      { label: 'W4', pct: 55 },
    ],
    categories: [
      { name: 'Housing & Rent', share: 42 },
      { name: 'Groceries & Dining', share: 26 },
      { name: 'Transport & Utilities', share: 19 },
    ],
  },
  weekly: {
    label: 'Weekly View',
    budgetLabel: 'Sample Weekly Pace',
    budgetUtilization: 92,
    thresholdNote: '90% threshold crossed — high-utilization warning active',
    bars: [
      { label: 'Mon', pct: 35 },
      { label: 'Wed', pct: 68 },
      { label: 'Fri', pct: 92 },
      { label: 'Sun', pct: 44 },
    ],
    categories: [
      { name: 'Dining & Coffee', share: 38 },
      { name: 'Subscriptions', share: 31 },
      { name: 'Travel', share: 21 },
    ],
  },
};

export function ExpenseXMockup() {
  const [period, setPeriod] = useState('monthly');
  const active = EXPENSEX_VIEWS[period];

  const isCritical = active.budgetUtilization >= 90;

  return (
    <div
      className="architect-border border border-[var(--border-subtle)] bg-[var(--bg-primary)]"
      aria-label="Interactive UI preview mockup for ExpenseX personal finance dashboard"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-primary)] uppercase">
            INTERFACE PREVIEW // ANALYTICS DASHBOARD (SAMPLE DATA)
          </span>
        </div>

        <div className="flex items-center gap-1.5" role="group" aria-label="Analytics timeframe">
          {Object.entries(EXPENSEX_VIEWS).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => setPeriod(key)}
              aria-pressed={period === key}
              className={`font-mono-tech min-h-8 cursor-pointer border px-2.5 py-1 text-[11px] uppercase transition-colors ${
                period === key
                  ? 'border-[var(--accent)] bg-[var(--accent-fill)] text-[var(--accent-ink)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-5">
        {/* Budget Utilization Bar (75% & 90% thresholds) */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-xs text-[var(--text-primary)] uppercase">
              {active.budgetLabel}
            </span>
            <span
              className={`font-mono-tech text-xs font-medium ${
                isCritical ? 'text-[var(--danger)]' : 'text-[var(--accent)]'
              }`}
            >
              {active.budgetUtilization}% UTILIZED
            </span>
          </div>

          <div
            className="mt-3 h-2.5 w-full overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-primary)]"
            role="progressbar"
            aria-valuenow={active.budgetUtilization}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Sample budget utilization"
          >
            <div
              className={`h-full transition-all duration-300 ${
                isCritical ? 'bg-[var(--danger)]' : 'bg-[var(--accent-fill)]'
              }`}
              style={{ width: `${active.budgetUtilization}%` }}
            />
          </div>

          <p className="font-mono-tech mt-2 mb-0 text-[11px] text-[var(--text-secondary)]">
            {active.thresholdNote}
          </p>
        </div>

        {/* Chart.js style bar preview & top categories */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 p-4">
            <div className="font-mono-tech mb-4 flex items-center justify-between text-[11px] text-[var(--text-secondary)] uppercase">
              <span>Chart.js Spend vs Budget</span>
              <span>27 Categories</span>
            </div>
            <div className="flex h-28 items-end gap-3 border-b border-[var(--border-subtle)] pb-2">
              {active.bars.map((bar) => (
                <div key={bar.label} className="flex flex-1 flex-col items-center gap-1.5">
                  <div className="flex h-20 w-full items-end bg-[var(--bg-primary)]">
                    <div
                      className="w-full bg-[var(--accent-fill)] transition-all duration-300"
                      style={{ height: `${bar.pct}%` }}
                    />
                  </div>
                  <span className="font-mono-tech text-[10px] text-[var(--text-secondary)]">
                    {bar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 p-4">
            <div>
              <div className="font-mono-tech mb-3 text-[11px] text-[var(--text-secondary)] uppercase">
                Category Allocation Share
              </div>
              <div className="space-y-2.5">
                {active.categories.map((cat) => (
                  <div key={cat.name} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--text-primary)]">{cat.name}</span>
                      <span className="font-mono-tech text-[var(--accent)]">{cat.share}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[var(--bg-primary)]">
                      <div
                        className="h-full bg-[var(--accent-fill)]"
                        style={{ width: `${cat.share}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="font-mono-tech mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <Download className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                CSV Export Ready
              </span>
              <span>Admin RBAC</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const STOCKROOM_VIEWS = {
  dashboard: {
    label: 'Dashboard',
    title: 'Operations overview',
    statOne: ['Monthly revenue', '₹1,24,800'],
    statTwo: ['Low-stock products', '08'],
    note: 'Revenue and product insights from paid orders',
  },
  orders: {
    label: 'Orders',
    title: 'Order lifecycle',
    statOne: ['Pending orders', '12'],
    statTwo: ['Stock movements', '146'],
    note: 'Create, pay, or cancel orders with inventory-aware workflows',
  },
};

export function StockRoomMockup() {
  const [view, setView] = useState('dashboard');
  const active = STOCKROOM_VIEWS[view];

  return (
    <div
      className="architect-border border border-[var(--border-subtle)] bg-[var(--bg-primary)]"
      aria-label="Interactive UI preview mockup for StockRoom inventory and order management system"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
        <div className="flex items-center gap-2">
          <Boxes className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-primary)] uppercase">
            INTERFACE PREVIEW // STOCKROOM OPERATIONS CONSOLE
          </span>
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label="StockRoom preview view">
          {Object.entries(STOCKROOM_VIEWS).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => setView(key)}
              aria-pressed={view === key}
              className={`font-mono-tech min-h-8 cursor-pointer border px-2.5 py-1 text-[11px] uppercase transition-colors ${
                view === key
                  ? 'border-[var(--accent)] bg-[var(--accent-fill)] text-[var(--accent-ink)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-12">
        <div className="space-y-2 border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 p-3 lg:col-span-4">
          <div className="font-mono-tech mb-3 flex items-center gap-2 text-[11px] text-[var(--text-secondary)] uppercase">
            <Database className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            PostgreSQL source of truth
          </div>
          {['Products', 'Customers', 'Orders', 'Stock movements'].map((item, index) => (
            <div
              key={item}
              className={`flex items-center justify-between border p-2.5 text-xs ${
                index === (view === 'dashboard' ? 0 : 2)
                  ? 'border-[var(--accent)]/60 bg-[var(--bg-primary)] text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 text-[var(--text-secondary)]'
              }`}
            >
              <span>{item}</span>
              <span className="font-mono-tech text-[10px] text-[var(--accent)]">API</span>
            </div>
          ))}
        </div>

        <div className="space-y-4 lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
            <span className="font-mono-tech text-[11px] text-[var(--accent)] uppercase">{active.title}</span>
            <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">LIVE DEMO DATA</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[active.statOne, active.statTwo].map(([label, value]) => (
              <div key={label} className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <div className="font-mono-tech text-[11px] text-[var(--text-secondary)] uppercase">{label}</div>
                <div className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)]">{value}</div>
              </div>
            ))}
          </div>
          <div className="flex items-start gap-3 border border-[var(--accent)]/50 bg-[var(--bg-secondary)] p-3.5">
            {view === 'dashboard' ? (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            ) : (
              <ShoppingCart className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            )}
            <p className="font-mono-tech m-0 text-[11px] leading-relaxed text-[var(--text-secondary)]">{active.note}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
