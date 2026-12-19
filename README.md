# GBTQ NWTA Hub (starter)

A two-page site: a public front page (`index.html`) and a planning-team page (`team.html`).
All content and links come from `config.js`. Edit that one file; nothing else needs touching.

## Put it online (GitHub Pages)
1. Create a new GitHub repository (e.g. `gbtq-nwta-hub`).
2. Upload these files.
3. Settings > Pages > Build from branch > `main` / root > Save.
4. In a minute or two the site appears at `https://<your-account>.github.io/<repo>/`.

## Fill in the links
Create each thing in the GCA Google Workspace, then paste its link into `config.js`:
- the shared event calendar (embed + share link)
- the Drive folders listed in `folders`
- the input form: see INPUT-APP-SETUP.md (Code.gs goes in the GCA Google account)
- the meeting finder web app
- the team email address / group

## Good to know
- Both pages are marked "noindex" so search engines are asked to skip them. That is a request, not a lock.
- A GitHub Pages site is public. The planning-team page is just a list of links; Google Drive and Calendar sharing is what actually controls who gets in. Don't put anything private in `config.js` or the pages.
- Hold off turning on Pages until the GBTQ Council has made the weekend official.

## Pages
- Home, Share your input, How we're planning, Planning team (and "I'm interested", hidden until `showInterest: true`).
- Add `logo.png` next to the pages to show the MKP logo in the header (copy it from the Meet repo). Without it, no logo shows.
- `process-data.js` holds the planning steps, timeline and decision list from MKP USA's Planner & MOU. The timeline counts back from `eventDate` in config.js: set the real start date.
- Keep names and sensitive notes out of every file here. Process, not people.
