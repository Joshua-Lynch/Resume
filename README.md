# Joshua Lynch | Portfolio

My portfolio site: projects, resume and contact details. I'm a systems engineer who automates IT and security operations with Python and PowerShell.

**Live site:** https://joshua-lynch.github.io/Resume

## Featured projects

- [Email-to-Badge Pipeline](https://github.com/Joshua-Lynch/email-badge-pipeline): badge-request emails to print-ready ID badges with a local LLM, OpenCV and Flask
- [Unwanted Software Remediation](https://github.com/Joshua-Lynch/unwanted-software-remediation): PowerShell removal of unwanted software and its persistence, built for RMM deployment
- [The Perfect Lap](https://github.com/Joshua-Lynch/ThePerfectLap-SeniorProject): Formula 1 telemetry vs a simulated lap (senior project)
- [Project: Chronoscape](https://github.com/Joshua-Lynch/ProjectChronoscape): C++ time-travel RPG, later ported to Roblox in Lua

## Editing the content

Almost everything on the page comes from [`src/data/data.tsx`](src/data/data.tsx): the hero text, about section, projects, education, work history, skills and contact links.

- Project cover images: `src/images/portfolio/`
- Profile photo: `src/images/profilepic.jpg`
- Downloadable resume: `public/Joshua_Lynch_Resume.pdf`

## Running it locally

Needs Node.js 20+ and Yarn 1 (`npm install -g yarn`).

```bash
yarn install
yarn dev        # http://localhost:3000
yarn build      # static site in ./out
```

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages through [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). In the repo's **Settings > Pages**, set **Source** to **GitHub Actions**.

To serve it from https://joshua-lynch.github.io instead of `/Resume`, rename the repo to `joshua-lynch.github.io`. The workflow picks up the new path automatically.

## Credits

Built on [react-resume-template](https://github.com/tbakerx/react-resume-template) by Tim Baker (MIT license, see [LICENSE](LICENSE)). Next.js, React, TypeScript and Tailwind CSS.
