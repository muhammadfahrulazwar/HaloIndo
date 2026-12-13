# v0.4.1 — Fix stale A1 shell after A2 deployment

The v0.3.0 worker used cache-first JavaScript URLs and waited for old tabs
to close before activating its replacement. A network-fresh HTML document
could therefore still load the old curriculum and report A2 as planned.

- All runtime JS imports and the CSS entrypoint now use a consistent release URL.
- The new worker refreshes its complete precache from the network, calls
  skipWaiting only after successful installation, then claims clients.
- Registration bypasses the HTTP cache when checking service worker updates.
- The existing progress key and audio cache are unchanged. Audio files and
  curriculum data are unchanged; only module URLs and shell behavior changed.
- On a legacy installation, navigate/reload online once to receive the new app.
- CI includes a browser migration from the actual pinned v0.3.0 release,
  checking 10 unlocked A2 units while a legacy tab remains open, with saved
  A1 progress, vocabulary, audio downloads and offline reload retained.

For future releases update the release suffix on **all** runtime module
imports, HTML entrypoints, precache URLs, shell cache and package version
together. The static test guards the release URL dependency graph.
