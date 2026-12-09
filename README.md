# Junior Frontend Developer Portfolio (Next.js + JavaScript + CSS)

Showcase portfolio built for hiring managers with **HTML5**, **Modern CSS**, **JavaScript**, **React.js**, **Next.js App Router**, **Git**, and **Live GitHub REST API** integration.

## Pages & Features

- **Home (`/`)**: Developer bio, stack matrix (`HTML`, `CSS`, `JavaScript`, `React.js`, `Next.js`, `Git`, `GitHub API`), featured projects grid (including **DummyJSON Market**, **Veloce E-Commerce**, and **NexusPulse Crypto Terminal**), live GitHub summary card, and Server Action contact form.
- **Project Case Studies (`/projects/[slug]`)**: Dynamic statically-generated (`generateStaticParams`) deep dives explaining architecture, engineering choices, and highlights.
- **Live GitHub API Explorer (`/github`)**: Server-rendered GitHub explorer supporting `?username=`, `?q=`, `?language=`, and `?sort=`, plus recent Git commit/PR activity.
- **API Route (`GET /api/github`)**: Proxy endpoint fetching profile, repos, and events from `https://api.github.com`.

## Customize With Your Info

1. Edit `DEVELOPER_PROFILE` in `src/lib/projectsData.js` (name, email, bio, project links).
2. Create `.env.local` from `.env.example` and set `GITHUB_USERNAME=your-github-username`.

## Run Locally

```powershell
cd c:\Users\fiseh\Documents\dashboard\portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
# Portfolio
