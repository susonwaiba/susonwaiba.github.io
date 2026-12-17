// Client entry, loaded by layouts/base.html: htmx, styles, and component behaviours.
import "htmx.org"; // registers window.htmx
import "./styles.css";
import { initComponents } from "htmx-ui";
import { initTheme } from "htmx-ui/theme";

// Static pages render aria-current from their route, but htmx swaps the body
// without a full reload. Keep the active nav link in sync with the current URL
// so boosted navigation always highlights the right item (including Home).
function syncActiveNavLink(): void {
  const normalize = (path: string) =>
    path.replace(/\/+$/, "").replace(/\/index\.html$/, "") || "/";
  const current = normalize(window.location.pathname);
  const links = document.querySelectorAll<HTMLAnchorElement>(
    "[data-navigation-menu] .navigation-menu-link[href]",
  );

  for (const link of links) {
    const href = link.getAttribute("href");
    if (!href) continue;

    // External links never mark a page as current.
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href)) {
      link.removeAttribute("aria-current");
      continue;
    }

    const target = normalize(new URL(href, window.location.origin).pathname);
    const active =
      target === "/"
        ? current === "/"
        : current === target || current.startsWith(`${target}/`);

    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initComponents(document);
  syncActiveNavLink();
});

// Wire up components inside content swapped in by htmx (htmx 4 fires this on each new element).
document.addEventListener("htmx:after:process", (e) => {
  initComponents((e.target as ParentNode) ?? document);
  syncActiveNavLink();
});

// htmx updates the URL before the swap finishes, so this catches every boosted
// navigation even when the response body is cached or the header is preserved.
document.addEventListener("htmx:after:swap", () => syncActiveNavLink());
