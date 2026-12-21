# vsthjalfun.is – new self-hosted site

This is a plain static site: just HTML and CSS files, no build step and no database. It is hosted free on **Cloudflare Pages** and stored in **GitHub**. When you change a file on GitHub, Cloudflare publishes the change automatically within about a minute.

## Before you go live (about 15 min)

1. **Photos**: put these in the `images/` folder. Your current photos on Squarespace stop working once you cancel, so download them first.
   - `images/hero.jpg`: portrait photo of you training a client (about 900×1100 px)
   - `images/hugi.jpg`: photo of you (about 700×800 px)
   - `images/og.jpg`: the image shown when the link is shared on Facebook or Messenger (1200×630 px)
   - Keep each photo under about 200 KB. https://squoosh.app is free and good for shrinking them.
2. **Sign-up form**: done. Your Web3Forms key is already in `skra-mig/index.html`.
3. **Contact email**: the site shows `hallo@vsthjalfun.is`. You have two options:
   - Turn on Cloudflare **Email Routing** (free; in Cloudflare go to your domain, then Email, then Email Routing) and forward `hallo@vsthjalfun.is` to your Gmail. This looks more professional.
   - Or search all the files for `hallo@vsthjalfun.is` and replace it with your Gmail address.
4. **Check the wording**: the FAQ answer to "Er binditími?" (is there a minimum commitment?) is my guess. Also read the two articles in `greinar/` and adjust them to sound like you.

## Deploy (about 20 min, all free)

1. **GitHub**: create an account at github.com, then click **New repository** and name it `vsthjalfun`. On the next page click **uploading an existing file** and drag in *everything in this folder*. Make sure `index.html` sits at the top level of the repository, not inside another folder. Then click **Commit**.
2. **Cloudflare**: create an account at dash.cloudflare.com. Go to **Workers & Pages**, then **Create**, then the **Pages** tab, then **Connect to Git**. Choose the `vsthjalfun` repository. For the build settings, set the framework preset to **None**, leave the build command **empty**, and set the output directory to `/`. Click **Deploy**. You will get a test address like `vsthjalfun.pages.dev`, so check the site there first.
3. **Move the domain to Cloudflare DNS**:
   - In Cloudflare click **Add a domain**, enter `vsthjalfun.is` and choose the Free plan. Cloudflare copies your current DNS records and then gives you **2 nameservers**.
   - Log in at **isnic.is** (where every .is domain is registered) and replace the current nameservers with Cloudflare's two.
   - The switch usually takes anywhere from a few minutes to a few hours.
4. **Connect the domain to the site**: in your Pages project open **Custom domains**, then add `www.vsthjalfun.is` and also `vsthjalfun.is`. The main address is **www.vsthjalfun.is** (same as the old Squarespace site, to keep Google rankings).
5. **Send the address without www to www**: go to Rules, then Redirect Rules, and create one that sends `vsthjalfun.is/*` to `https://www.vsthjalfun.is/${1}` with a 301 redirect.
6. **Cancel Squarespace only after** the new site is live on vsthjalfun.is.

## Google (the step that matters most)

Your current site has **no pages in Google at all**. Fix that the same day you go live:

1. **Google Search Console** (search.google.com/search-console): add the property as a *Domain*, and verify it with the TXT record Google gives you (in Cloudflare: DNS, then Add record). Then submit the sitemap `https://www.vsthjalfun.is/sitemap.xml`. Under **URL inspection**, click "Request indexing" for `/`, `/fjarthjalfun/` and `/einkathjalfun-selfossi/`.
2. **Google Business Profile** (business.google.com): create a profile for "VS Þjálfun" with the category *Personal trainer*, set it up as a service-area business covering Selfoss and Iceland, and add the website. Ask every client for a Google review. This is what gets you onto the map for "einkaþjálfari Selfossi".
3. **Links to your site**:
   - Ask World Class to create a trainer page for you that links here. Their trainer pages already rank on Google.
   - Put the link in your Instagram, Facebook and TikTok bios.
   - Ask whether ÍAK/Keilir lists its graduates.
   - Get covered by local Selfoss media such as sunnlenska.is and dfs.is.
4. **Write a new article every month** in `greinar/`. Copy one of the existing article folders and update `sitemap.xml`.

## Editing the site later

Open the file on GitHub, click the pencil icon, edit, then click **Commit**. Cloudflare publishes the change automatically.
