# Comms IA Prototype

A Communication Preferences settings page prototype. Built with React 19, Vite 7, and Tailwind CSS 4.

## Setup (one time)

### 1. Clone the repo

```bash
cd ~/stripe
git clone https://github.com/avonclausburg-stripe/Comms-IA-2.git comms-ia-2
cd comms-ia-2
```

### 2. Install dependencies

```bash
npm install
```

### 3. If Santa blocks you

If you get a Santa error when running `npm run dev` (it blocks esbuild), do this:

1. Find another Stripe prototype or sail-dashboard project on your machine that already runs (e.g. AshleyTestRepo or any repo created from the `sail-dashboard-starter` template)
2. Copy its `node_modules` folder into this project:

```bash
cp -R ~/stripe/YOUR-WORKING-PROJECT/node_modules ~/stripe/comms-ia-2/node_modules
```

3. Try `npm run dev` again — it should work now.

### 4. Start the dev server

```bash
npm run dev
```

Visit the URL shown in terminal (usually `http://localhost:5173`).

---

## Making content changes with Claude Code

You don't need to touch any code. Here's how to update the notification labels:

1. Open `CONTENT.md` in this repo — it has all the notification labels organized by tab and section
2. Edit the labels however you want (add, remove, rename, reorder)
3. Open Claude Code in this folder and paste the entire updated `CONTENT.md` file, then say: **"update the prototype to match this content"**
4. Claude will update the code for you. Refresh your browser to see the changes.

### Example changes you can make in CONTENT.md

- Add a new row: just add a new `- ` bullet under any section
- Remove a row: delete the bullet line
- Rename a row: change the text after `- `
- Add a new section: add `### Section: Your Section Name` and bullets below it
- Add a new tab: add `## Tab: Your Tab Name` and sections below it

---

## Project structure (for Claude Code)

```
CONTENT.md                                          ← Edit this to change content
src/prototypes/prototype3/pages/CommunicationPreferences.jsx  ← The main component
src/prototypes/prototype3/App.jsx                   ← Routes
src/prototypes/prototype3/SidebarNav.jsx            ← Sidebar navigation
```
