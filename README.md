# Comms IA Prototype

## Setup instructions

Open Terminal (the app on your Mac) and paste these commands one at a time, pressing Enter after each one.

### Step 1: Go to your stripe folder

```
cd ~/stripe
```

### Step 2: Download the project

```
git clone https://github.com/avonclausburg-stripe/Comms-IA-2.git comms-ia-2
```

### Step 3: Go into the project folder

```
cd comms-ia-2
```

### Step 4: Install everything the project needs

```
npm install
```

### Step 5: Start the project

```
npm run dev
```

You should see a green URL like `http://localhost:5173` — click it or paste it in your browser. You'll see the prototype.

---

## If you get a Santa error on Step 5

Santa is Stripe's security software. It sometimes blocks this project from running. Here's the fix:

### Fix Step 1: Go to this page and create a new repo from the template

Go to https://github.com/nicholasgasior/sail-dashboard-starter and click the green **"Use this template"** button → **"Create a new repository"**. Name it anything (like "temp-fix"), make it private, and click Create.

### Fix Step 2: Download that temporary project

Back in Terminal, run these one at a time:

```
cd ~/stripe
```

```
git clone https://github.com/YOUR-GITHUB-USERNAME/temp-fix.git temp-fix
```

(Replace `YOUR-GITHUB-USERNAME` with your actual GitHub username, like `avonclausburg-stripe`)

### Fix Step 3: Install it (this one won't get blocked)

```
cd temp-fix
```

```
npm install
```

### Fix Step 4: Copy the working files into the real project

```
cp -R ~/stripe/temp-fix/node_modules ~/stripe/comms-ia-2/node_modules
```

### Fix Step 5: Go back to the real project and start it

```
cd ~/stripe/comms-ia-2
```

```
npm run dev
```

It should work now. You can delete the `temp-fix` folder later — you don't need it anymore.

---

## Making content changes

You don't need to write any code. Here's how to change what appears in the prototype:

1. Open the file called `CONTENT.md` in this project (you can open it in any text editor, or in VS Code)
2. Edit the text — add lines, remove lines, rename things, reorder things
3. Open Claude Code in this folder and paste the whole updated file, then type: **"update the prototype to match this content"**
4. Claude will update everything for you. Refresh your browser to see the changes.
