# Run Doc — Starting University

## Reproduce uncommitted artifacts
No special env files needed. Dependencies are already installed.

## How to run
```bash
npm install
npx vite --port 3000
```
Vite auto-selects the next free port if the default (3000) is taken.

## Detached start (for preview registration)
On Windows, use `node_modules/vite/bin/vite.js` directly (not the `.bin/vite` shim):
```bash
node node_modules/vite/bin/vite.js --port 3000
```
