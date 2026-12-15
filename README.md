## Local build and Vercel deployment

Run these commands from the project directory:

```bash
cd ~/kitsvelte/yam26
```

### 1. Save your work

Commit and push your changes to GitHub as usual. If automatic Vercel Git builds remain enabled, the push may also start a remote build.

### 2. Build and deploy a preview

```bash
npx --yes --package=vercel -- vercel pull --environment=preview
npx --yes --package=vercel -- vercel build
npx --yes --package=vercel -- vercel deploy --prebuilt
```

The first command downloads the Vercel CLI if needed and may prompt you to log in and link the project. Choose **Search all projects**, then select the existing `yam26` project rather than creating a new one. It downloads the preview settings; the next two commands build locally and upload the result to Vercel.

Open the **Preview** URL and check the site.

### 3. Build and deploy to production

Once the preview looks right:

```bash
npx --yes --package=vercel -- vercel pull --environment=production
npx --yes --package=vercel -- vercel build --prod
npx --yes --package=vercel -- vercel deploy --prebuilt --prod
```

Check the live site after the deployment finishes.

**Keep the image cache:** `npm ci` removes `node_modules`, including the `imagetools` cache. Back it up first if you need to run `npm ci`.

### Simplified...Minimally...

Initially, install the `vercel` package:

```bash
npm i -g vercel
```

then:

```bash
vercel build
vercel deploy --prebuilt --prod
```

Simple and fixes the timeout problems by building locally.
