# AGENTS.md - Development Guidelines & Technical Specifications

This document outlines the architectural rules, security constraints, and coding standards required for developing this browser extension using **WXT** and **TypeScript**.

---
## CRITICAL RULES - MUST FOLLOW

### RESPONSES

- Be concise

### PLANNING MODE

- Ask clarifying questions
- Never assume design, tech stack, features

### CHANGE / EDIT MODE

- Update/create tests for features
- Use best model: premium for complex tasks, mid-tier for simple tasks, docs or lookups
- Tool call cap: stop + explain after 5 tools with no progress

### TESTING

- Use available test tools
- Always test, never assume work
- If no test tools, ask user if skip

---

## Tech Stack & Universality

* **Framework:** WXT (Web Extension Tools) targeting Manifest V3.
* **Language:** TypeScript (strict mode enabled).
* **UI & Rendering:** Vanilla JavaScript / native DOM API encapsulated within WXT's Shadow DOM (`createShadowRootUi`).
* **Data Validation:** Zod for runtime message schema validation and type safety.
* **Testing:** Playwright (E2E) relying exclusively on **local HTML fixtures**.
* **Cross-Browser Universality (Golden Rule):**
  * The codebase must be 100% universal and execute identically across Chrome, Firefox, Edge, and Safari.
  * **Strictly prohibit** vendor-specific or non-standard browser APIs.
  * Always use the universal `browser.*` API namespace (via WXT's built-in polyfill/wrapper) rather than un-polyfilled `chrome.*`.

---

## Architecture & Locality of Behavior

* **WXT Conventions:** Adhere strictly to WXT's standard directory structure (`entrypoints/` for content scripts, background service worker, and popup).
* **Locality of Behavior (Co-location):**
  * Do not prematurely fragment code across deep folder hierarchies.
  * Co-locate feature logic, native DOM components, and dedicated CSS styles in close proximity.
  * Keep the architecture flat, simple, and maintainable (*Keep It Simple*).

---

## UI Construction & Encapsulation

* **DOM Element Creation:**
  * **Absolute Ban:** Do NOT use `innerHTML`, `outerHTML`, `insertAdjacentHTML`, or `eval()` under any circumstances to prevent XSS vulnerabilities.
  * Construct UI elements exclusively via the native DOM API (`document.createElement`, `textContent`, `setAttribute`, `addEventListener`).
* **CSS Isolation & Shadow DOM:**
  * Use WXT's `createShadowRootUi` helper inside Content Scripts to completely isolate injected UI components from host page styles.
  * Inject component-specific CSS scoped inside the Shadow Root context provided by WXT.

---

## Security & MV3 Threat Model

1. **Credential Handling & Privacy:**
   * **STRICTLY FORBIDDEN:** Storing, caching, or transmitting user credentials, passwords, or authentication tokens in `chrome.storage`, `browser.storage`, or global variables.
   * The extension must rely on existing browser-managed sessions and cookies automatically included in standard `fetch()` requests.
2. **Message Bus Validation:**
   * All messages exchanged across contexts (`Content Script` <-> `Background Worker` <-> `Popup`) MUST be validated using **Zod** schemas.
   * Reject non-conforming messages immediately to prevent malicious third-party scripts on the host page from abusing extension capabilities.

---

## Resilient Selector Strategy (Accessibility & Web Semantics)

When interacting with the target site's DOM (simulating clicks, querying elements):

* **Prioritize Accessibility (A11y) Selectors:**
  1. ARIA roles and labels: `[role="button"]`, `[aria-label="..."]`.
  2. Associated form elements: `<label>`, `button`, `input[type="submit"]`.
  3. Stable, visible text content.
* **Forbidden Selectors:** Obfuscated or dynamically generated CSS classes produced by build tools (e.g., `.css-19xqa83`, `.jss123`).
* **Selector Failure Handling (Logging):**
  * Never fail silently on missing selectors.
  * Emit an explicit, structured warning log to the console.

---

## Testing Strategy (Playwright + HTML Fixtures)

* **Zero External Network Dependencies:**
  * E2E Playwright tests must **never** hit live production websites to avoid flakiness, rate limits, or network latency.
  * Tests must run strictly against **local HTML fixtures** (`tests/fixtures/*.html`) that mock the target page structure.
* **API Route Mocking:**
  * Use Playwright's `page.route()` to intercept and mock backend API responses.
* **Shadow DOM Inspection:**
  * Leverage Playwright's native ability to traverse Shadow DOM roots when asserting against injected WXT UI components.
