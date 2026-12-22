ORION GALAXY WAKE-UP — GITHUB PAGES

This separate static launcher shows a continuously animated galaxy while it checks
the Render service. When /healthz returns the expected ORION readiness JSON, it
opens the existing Render app. The current app, authentication, security gate,
chat history, Gemini connection and cinematic splash remain on Render.

GITHUB PAGES
1. In the existing ORION-AI repository, create a root folder named docs.
2. Upload the five files in this folder directly into docs/ (not a nested folder).
3. Commit and push.
4. Open repository Settings > Pages.
5. Choose "Deploy from a branch", branch "main", folder "/docs", then Save.
6. Wait for publication at https://adityapatelan-droid.github.io/ORION-AI/

RENDER
1. Replace the repository's web_app.py with the supplied updated web_app.py.
2. Commit and push so Render redeploys.
3. Keep all existing Render environment variables unchanged.

PWA ICON
The existing installed shortcut was installed from Render and still opens Render.
After the GitHub Pages launcher is published and tested, install the PWA from the
GitHub Pages URL. Remove the old home-screen shortcut only after testing the new
one. The launcher uses the existing ORION icon extracted from the submitted file.

The /healthz endpoint reveals only {"status":"awake","service":"ORION"}.
It does not expose passwords, API keys, tokens, chats, or account details.
