# MakerMind — Changelog

All notable changes to MakerMind are documented here.
Format: `[vX.Y.Z] — YYYY-MM-DD`

**Versioning rules:**
- **X.0.0** Major — full rebuild or new architecture
- **X.Y.0** Minor — new feature or screen (logged here)
- **X.Y.Z** Patch — bug fix, text tweak, style change (not logged)

---

## [v1.0.0] — 2025-06-08
### Added
- Initial MakerMind PWA release
- Idea capture with Title, Category, Status, Notes, Tags
- 4 default categories: Project Ideas, DIY/Hardware, Smart Home, Shopping/Sourcing
- 5 default statuses: Idea, Planning, In Progress, Done, On Hold
- Filter pills by category and status
- Full-text search
- AI expansion powered by Claude API
- AI expansion saved per idea card
- LocalStorage persistence across sessions
- Dark maker-aesthetic UI (Syne + DM Sans fonts)
- Card grid with colour-coded category accents

---

## [v1.1.0] — 2025-06-08
### Added
- Voice input for Title and Notes fields (🎙 button, Chrome on Android)
- PWA manifest and service worker for offline support and home screen install
- App icons (192×192 and 512×512)
- Installable on Android via Chrome "Add to Home Screen"

---

## [v1.2.0] — 2025-06-08
### Added
- Settings screen with full category and status management
- Add custom categories with icon picker (32 icons) and colour picker (16 colours)
- Add custom statuses with name and colour wheel
- Reorder categories and statuses with ↑↓ buttons
- Delete categories and statuses with usage warning
- Reset to defaults button (preserves ideas)
- All dropdowns and filter pills update dynamically from settings
- Bottom navigation bar (Ideas · Settings)

---

## [v1.3.0] — 2025-06-08
### Added
- Inline rename for categories and statuses (tap ✎, edit, Save or Enter)
- About page with creator info, Lab Nextdoor branding, GitHub & Facebook links
- Motto: "Build. Break. Learn." by Karim Amer
- PayPal support button (paypal.me/KarimAmer914)
- Version tracking and CHANGELOG introduced
- Bottom nav expanded to 3 tabs: Ideas · Settings · About
- "Clear all ideas" button in Settings → Data

---

## [v1.4.0] — 2025-06-08
### Added
- Free on-device AI via Transformers.js (Xenova/flan-t5-small, ~50MB, works offline after first load)
- AI engine chooser shown on first "Expand" tap — user picks Free or Claude API
- Settings → AI Engine section to switch engine anytime
- Claude API key input in Settings — stored only on-device, never in source code
- Honest speed/quality warning shown when Free AI is selected
- "Expand" button label and subtitle reflect active engine dynamically
- In-app update notification — bottom sheet shows what's new when a new version is available
- "Update Now" applies update instantly, "Later" dismisses until ready
- "Check for Update" button in About page for manual trigger

### Changed
- About page footer updated to "AI-powered" (engine-agnostic)
- PWA install prompt now appears correctly on Android Chrome (manifest fix)
- App icon updated to official Lab Nextdoor puzzle mark

---

## [v1.5.0] — 2025-06-08
### Added
- Live info ticker at the top of the home screen
- Smooth continuous scroll with color-coded message types (tip, feature, version, motto, use, ai, community)
- Ticker content fetched from ticker.json on GitHub — update messages without an app release
- Falls back to cached messages offline, then built-in fallback if no cache
- Tappable messages — version/feature taps open About, AI taps open Settings, community taps open links
- ticker.json file — edit on GitHub anytime to push new tips, announcements or feature hints to all users

---

## [v1.6.0] — 2025-06-08
### Added
- Pollinations AI engine — completely free, no account or API key needed
- Google Gemini engine — free API key from aistudio.google.com (1,500 requests/day, no credit card)
- 3-engine chooser: Pollinations · Google Gemini · Claude API
- Gemini API key stored on-device only, never in source code
- Engine-specific key validation (Gemini keys start with AIza…, Claude with sk-ant-…)

### Changed
- Removed Transformers.js (on-device model) — was too slow and gave poor quality on mobile
- AI engine chooser now shows all 3 options with clear descriptions
- Settings → AI Engine updated to show correct key instructions per engine

---

## [v2.0.0-alpha1] — 2025-06-08
### Major — MakerMind reborn as AI Project Copilot
### Added
- Repositioned as AI Project Copilot for Makers & Builders
- Structured AI Project Blueprint with 6 sections: Summary · Hardware · Software · Risks · Milestones · First Step
- 4 AI engines: Pollinations (free, no key) · Groq/Llama 3 (free key) · Google Gemini (free key) · Claude API (paid key)
- Direct links to get free API keys shown in Settings and chooser
- Automatic silent migration from v1 ideas → v2 projects schema
- New maker-focused default categories: Homelab · Smart Home · ESP32 · 3D Printing · Electronics
- Groq API key support (starts with gsk_…)
- Complete clean rebuild — no accumulated patch issues

### Changed
- "Ideas" renamed to "Projects" throughout
- "AI Expansion" renamed to "Project Blueprint"
- "Expand with AI" renamed to "Generate Blueprint"
- App tagline updated to "AI Project Copilot for Makers & Builders"
- Bottom nav: "Ideas" → "Projects"

---

## [v2.0.0] — 2026-12-20
### Major — first stable release (alpha ends)
### Added
- Tasks per project with checkboxes and a progress bar (also shown on project cards)
- Backup & restore: export all projects, categories and statuses to a JSON file, and import (replace or merge). API keys are never exported
- Web App Manifest ready for packaging as an Android app (PWABuilder)

### Changed
- About page now shows the correct version and What's New
- App asks the browser to protect its stored data from automatic cleanup
- OpenRouter now uses the `openrouter/free` auto-router, with a fallback model
- Gemini now tries several current models in order instead of one fixed name
- Leftover "Groq" wording replaced with OpenRouter

---

## [v2.1.0] — 2026-12-30
### Added
- One tap turns the milestones of a blueprint into tasks
- Arabic voice input (Settings → Voice Input); Arabic text is shown right to left
- Backup reminder on the home screen
- The phone's Back button closes the open window, Settings or About instead of the app
- "Save your changes?" question before closing a project with unsaved changes

### Changed
- Task changes in a saved project are saved at once
- Grey text is easier to read

---

## [v2.2.0] — 2026-12-30
### Added
- "Investigate with another AI app": packs the project into a ready question and opens the phone's Share menu (Claude, ChatGPT, Gemini or any other app), or copies it
- Four ready questions: everything, parts and prices, what could go wrong, simpler or cheaper. The text can be changed before sending

---

## [v2.3.0] — 2026-12-30
### Added
- "Investigate" inside MakerMind: the chosen AI engine answers, and the answers are saved in the project (and in backups)
- "My own question"
- Bold text, all headings and links are shown properly in AI answers

### Changed
- Pollinations: long questions work, and the app waits and tries again when the free limit is reached
- Ready questions no longer invite the AI to invent links

---

## [v2.4.0] — 2026-12-31
### Added
- Plan anything: Making and electronics, Events, Travel, Shopping, Home and repairs, Learning, Something else
- First-use setup in 3 steps: what you plan, voice language, AI engine. Open it again in Settings
- Each kind of plan has its own blueprint sections, ready questions and examples
- Every category has a kind of plan, which can be changed in Settings

### Changed
- Tagline: "Turn any idea into a plan"
- Blueprints are written in the language of the idea
- Existing categories stay as they are, as "Making and electronics"
- The app opens even when the internet is slow: its fonts are now stored inside the app

---

## [v2.5.0] — 2026-12-31
### Added
- "Paste an answer": keep an answer from Claude, ChatGPT, Gemini or any other AI app in the project

### Changed
- Milestones become short tasks, never cut in the middle of a word
- The line above the name on the home screen is "Turn any idea into a plan"
