import { j as e } from "./index-DZ16S_dU.js";
import { r as t, L as a } from "./react-vendor-DZKh8Q8l.js";
import { q as r, r as s } from "./icons-BiC56_wq.js";
function i() {
  return (
    t.useEffect(() => {
      document.title = "404 — Route Not Found | Dibyanshu Chauhan";
    }, []),
    e.jsx("main", {
      id: "main-content",
      tabIndex: -1,
      className:
        "arch-grid-bg flex min-h-[calc(100dvh-16rem)] items-center bg-[var(--bg-primary)] py-20",
      children: e.jsx("div", {
        className: "mx-auto max-w-3xl px-4 sm:px-6 lg:px-8",
        children: e.jsxs("div", {
          className:
            "architect-border border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-8 sm:p-12",
          children: [
            e.jsxs("div", {
              className: "flex items-center gap-3",
              children: [
                e.jsx(r, {
                  className: "h-5 w-5 text-[var(--accent)]",
                  "aria-hidden": "true",
                }),
                e.jsx("span", {
                  className:
                    "font-mono-tech text-xs tracking-[0.18em] text-[var(--accent)] uppercase",
                  children: "ERROR 404 // ROUTE UNMAPPED",
                }),
              ],
            }),
            e.jsx("h1", {
              className:
                "font-display mt-6 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl",
              style: { textWrap: "balance" },
              children: "This architectural coordinate does not exist.",
            }),
            e.jsx("p", {
              className:
                "mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]",
              children:
                "The route you requested could not be found. Return to the main portfolio index to explore featured MERN & AI projects, skills, and contact details.",
            }),
            e.jsx("div", {
              className: "mt-8 flex flex-wrap gap-3",
              children: e.jsxs(a, {
                to: "/",
                className:
                  "font-mono-tech inline-flex min-h-12 items-center gap-2 border border-[var(--accent)] bg-[var(--accent-fill)] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[var(--accent-ink)] uppercase no-underline transition-opacity hover:opacity-90",
                children: [
                  e.jsx(s, { className: "h-4 w-4", "aria-hidden": "true" }),
                  e.jsx("span", { children: "Back to Portfolio" }),
                ],
              }),
            }),
          ],
        }),
      }),
    })
  );
}
export { i as default };
