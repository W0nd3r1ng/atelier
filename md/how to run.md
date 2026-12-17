In JavaScript/Node you usually run a file, or open an `.html` file directly. This project is a Next.js app, so you start a local web server and open it in your browser.

**1. Open the terminal in VS Code** (`` Ctrl+` ``) in the `atelier` folder.

**2. Make Node available.** The agent installed Node into `C:\Tools\nodejs` and it isn't on your PATH, so a new terminal won't find `npm`. Run this in each new terminal:

```powershell
$env:PATH='C:\Tools\nodejs;'+$env:PATH
```

To fix this permanently, add `C:\Tools\nodejs` to your user PATH (Windows search → "Edit environment variables for your account" → Path → New). Then restart VS Code.

**3. Start the dev server:**

```powershell
$env:CONTENT_SOURCE='local'
npm run dev
```

Wait for the line that says `Local: http://localhost:3000`.

**4. Open `http://localhost:3000` in your browser.** The page updates when you save a file. Stop the server with `Ctrl+C`.

**What to check**

| URL                                            | What you should see                                                                                    |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `/`                                            | Full homepage                                                                                          |
| `/work` and `/work?category=ai`                | Project grid, filters working                                                                          |
| `/work/sample-project-01`                      | A case study page                                                                                      |
| `/work/sample-project-05`                      | 404, because it's archived (the agent's test used this slug; check the seed file if your slugs differ) |
| `/services` and `/services/creative-direction` | Service pages                                                                                          |
| `/studio`                                      | About page, with no team section since the team list is empty                                          |
| `/contact`                                     | Inquiry form. A valid submit prints to the terminal, not to email                                      |
| `/design-system`                               | The Phase 1 component showcase                                                                         |
| `/labs`                                        | 404, because the feature flag is off                                                                   |

Also test it on a phone-sized screen. Press `F12` in the browser, then `Ctrl+Shift+M`, to toggle the device view.

**Optional: check the production build**

```powershell
npm run build
npm start
```

The failed build in the agent's log was the guard working as intended. It refuses `CONTENT_SOURCE=local` when `VERCEL_ENV=production`, so fake content can't go live.

If the page doesn't load or you see an error, paste the terminal output here.
