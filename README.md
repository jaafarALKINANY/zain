# zain

Website for **Zain Pharma — Scientific Drug Bureau** (زين فارما), Baghdad. Live at https://zainpharma.com

Static multi-page site (16 pages, plain HTML/CSS/JS, no build step), hosted on Cloudflare.

```
public/          the site (served as-is)
wrangler.jsonc   Cloudflare Workers static-assets config (project name: zain)
```

## Deploy
Cloudflare builds from `main`: deploy command `npx wrangler deploy`. No build command.

## Local preview
```
cd public && python3 -m http.server 8766
```
