## Personal Landing Page (React + Vite)

This is a simple personal landing page built with **React** and **Vite**. It displays a hero section with a profile photo and key information, plus a photo gallery and a call-to-action section.

You can customize it for any person by editing the content in `src/App.jsx`.

### Run the project locally

1. Open a terminal in this folder (`personal-landing`).
2. Install dependencies:

```bash
npm install
```

3. Start the dev server:

```bash
npm run dev
```

4. Open the URL shown in the terminal (usually `http://localhost:5173`).

### Customize the content

- **Basic info, contact, social links, and photos** are defined in the `person` object in `src/App.jsx`.
- Replace the example text, email, phone, and social URLs with your own.
- Replace the example photo URLs with your own image URLs, or local images you add under `src/assets`.

### Build for production

To create an optimized production build:

```bash
npm run build
```

The output static files will be in the `dist` folder.

### Deploying to GitHub + Vercel

1. **Create a Git repository**
   - In this `personal-landing` folder, run:

```bash
git init
git add .
git commit -m "Initial personal landing page"
```

2. **Push to GitHub**
   - Create a new empty repository on GitHub (without initializing it with files).
   - Follow GitHub's instructions after repo creation, for example:

```bash
git remote add origin https://github.com/YOUR_USERNAME/personal-landing.git
git branch -M main
git push -u origin main
```

3. **Connect to Vercel**
   - Go to the Vercel dashboard and **Import Project** from GitHub.
   - Select the `personal-landing` repository.
   - Vercel should automatically detect it as a **Vite** project.
   - Default settings usually work:
     - **Framework Preset**: Vite
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
   - Click **Deploy**.

4. After deployment finishes, Vercel will give you a public URL where your landing page is live.

