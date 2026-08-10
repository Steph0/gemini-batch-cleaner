# Gemini Batch Cleaner

**Gemini Batch Cleaner** is a browser extension built as a productivity tool to help automate batch cleaning and management of your Google Gemini conversation history.

## Key Features

- **Automated Batch Cleaning:** Easily clear or remove multiple conversation history items without manual repetition.
- **Privacy & Locality:** Runs locally inside your browser using standard session handling.

## Development & Technical Guidelines

For complete details on the architecture, tech stack (WXT, TypeScript, Playwright), security constraints, and coding guidelines, please refer to [AGENTS.md](./AGENTS.md).

### Dev server

```sh
npm run dev
```

### Testing

Project requires a system that can run [Playwright](https://playwright.dev/docs/intro) tests.
You will need Playwright required system dependencies and 'chromium' test browser.

```sh
# Launch test suite
npm run test
```

## License

Please refer to the [LICENSE](./LICENSE) file for usage and distribution terms.
