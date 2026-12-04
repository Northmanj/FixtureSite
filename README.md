# Touchline — Football Pools Management System

A dark-themed, browser-based football league pools prototype built with plain HTML, CSS and JavaScript. It uses LocalStorage for data persistence and includes public pages plus an administrator area.

## Run locally

**Option 1:** Open `index.html` in a modern browser.

**Option 2 (recommended):** From this folder run:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Public and admin pages

- Public match centre: `http://localhost:8000/index.html`
- Administrator page: `http://localhost:8000/admin.html`

The public page contains no administrator controls. Open `admin.html` directly to access the administrator sign-in page.

No npm packages, build tools, database or API keys are required. Google Fonts are loaded from the internet; the application itself works without them using fallback fonts.

Open `admin.html` directly and sign in with an administrator account. The seeded Super Admin account is restored if missing from older browser data.

## Included functionality

### Public
- Overview dashboard with pool/team/fixture/result counts
- Pool directory
- Pool detail page with registered teams, league table, fixtures and results
- Fixtures and results page with pool/status filters
- Standings page
- Public matchday gallery and home-page carousel linked to fixtures
- Public team directory and team profiles with player, substitute, coach and assistant-coach rosters

### Admin
- Demo login and logout
- Create, edit and delete administrator accounts with Super Admin, Administrator, Manager and Scorekeeper roles
- Super Admins and Administrators manage all sections; Managers manage pools, teams and squads, participants, fixtures and gallery images; Scorekeepers can enter results
- Create, edit and delete pools
- Create, edit and delete teams
- Add team photos and manage each team's players, substitutes, coaches and assistant coaches, including optional portraits, shirt numbers, positions and short profiles
- Register teams in one or more pools
- Create, edit and delete participants, including optional email/phone details and registration in one or more pools
- Create, edit and delete fixtures
- Manually enter, revise or clear results
- Upload and remove JPEG, PNG or WebP gallery images and associate them with a fixture
- Automatic league table calculations
- Configure points for wins and draws
- Change the signed-in administrator username and password from Admin → Settings
- Export LocalStorage data as JSON
- Restore sample data

### Standings rules
Completed matches only are included. Default scoring is 3 points for a win, 1 for a draw and 0 for a loss. Teams are ordered by points, goal difference, goals scored, then team name.

## Data storage

All application data is stored in browser LocalStorage under:

`touchline_football_pools_v1`

The signed-in account ID is stored in sessionStorage and ends when the browser session ends. Gallery, team and member images can be uploaded at any file size and are resized before being stored in LocalStorage. The browser's total storage quota still applies. Clearing browser site data will remove the prototype's saved records. Use **Admin → Settings → Export backup** to download a JSON copy.
Optional participant email addresses and phone numbers are stored in the same LocalStorage data and are not encrypted; use only test data in this prototype.

## Important security and deployment notes

This is a frontend prototype, not a secure production system. Account passwords are stored as plain text in LocalStorage; role checks are client-side and can be bypassed by a user with browser developer tools. A built-in demo account is seeded by `js/storage.js`. LocalStorage is not shared between devices or browsers, and there is no server-side authorization. Use only test accounts and data.

Before public deployment:
1. Add a backend API and database (for example Node.js/Express with PostgreSQL or MySQL).
2. Store passwords as salted hashes using a suitable password-hashing algorithm.
3. Enforce authentication and role permissions on the server for every write operation.
4. Validate all input on the server and add CSRF/rate-limit protections as appropriate.
5. Use HTTPS, backups, audit logs and secure session cookies.
6. Replace browser-only data access with authenticated API calls.

## Project structure

```text
football-pools/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── storage.js
│   ├── standings.js
│   └── app.js
└── assets/
```
