/**
 * Main entry point — delegates to shared utilities.
 *
 * Individual init functions live in shared/utils.js so every page
 * can cherry-pick only what it needs without duplicating logic.
 */
document.addEventListener('DOMContentLoaded', () => {
  SiteUtils.initAll();
});
