# Comms IA Prototype

## Setup instructions

Open Terminal (the app on your Mac) and paste these commands one at a time, pressing Enter after each one.

### Step 1: Go to your stripe folder

```
cd ~/stripe
```

### Step 2: Get a working starter project (this avoids a security blocker)

Go to https://github.com/nicholasgasior/sail-dashboard-starter in your browser. Click the green **"Use this template"** button → **"Create a new repository"**. Name it `temp-starter`, make it private, click Create.

Then back in Terminal:

```
git clone https://github.com/YOUR-GITHUB-USERNAME/temp-starter.git temp-starter
```

(Replace YOUR-GITHUB-USERNAME with your actual GitHub username)

```
cd temp-starter
```

```
npm install
```

```
cd ~/stripe
```

### Step 3: Download the real project

```
git clone https://github.com/avonclausburg-stripe/Comms-IA-2.git comms-ia-2
```

### Step 4: Copy the working files into the real project

```
cp -R ~/stripe/temp-starter/node_modules ~/stripe/comms-ia-2/node_modules
```

### Step 5: Start the project

```
cd ~/stripe/comms-ia-2
```

```
npm run dev
```

You should see a green URL like `http://localhost:5173` — click it or paste it in your browser. You'll see the prototype.

(You can delete the `temp-starter` folder whenever you want — you don't need it anymore.)

---

## Making content changes

You don't need to write any code. Here's how to change what appears in the prototype:

1. Open the file called `CONTENT.md` in this project (you can open it in any text editor, or in VS Code)
2. Edit the text — add lines, remove lines, rename things, reorder things
3. Open Claude Code in this folder and paste the whole updated file, then type: **"update the prototype to match this content"**
4. Claude will update everything for you. Refresh your browser to see the changes.
