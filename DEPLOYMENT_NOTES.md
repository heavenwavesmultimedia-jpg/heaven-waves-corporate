# Corporate site deployment notes

## Deployment separation
Deploy this project as the application serving `heavenwavesmultimedia.com`. Do not deploy it over the existing TV & Radio application's directory or release pipeline. The TV & Radio public website must remain at its existing production address until the owner confirms the final navigation target.

## Environment values
- `VITE_BROADCASTING_URL`: required to activate the corporate site's handoff button to the independently deployed TV & Radio website.
- `VITE_CONTACT_EMAIL`: optional; when set, the contact form prepares an email draft in the visitor's email application. It is not a server-side form endpoint.

Vite embeds `VITE_*` values in the public client bundle. Never put passwords, Supabase service-role keys, database credentials, private API keys or other secrets in these variables.

## Build and hosting
1. `npm install`
2. Set approved environment values in the corporate deployment environment.
3. `npm run build`
4. Publish only this project's `dist/` directory to the corporate website's separate hosting root.
5. Configure SPA fallback so valid application paths resolve to `index.html`.
6. Confirm the existing TV & Radio application is still deployed separately and configure its confirmed public URL as `VITE_BROADCASTING_URL`.

## Do not do as part of this deployment
- Do not replace or overwrite the existing broadcasting site's source directory.
- Do not edit its router, CSS, registration, authentication, Supabase schema or Android project.
- Do not change MediaMTX, AzuraCast, FFplayout, Nginx streaming proxies, playlists, schedules, publisher endpoints or streaming DNS as part of building this corporate site.
- Do not proxy the corporate domain to the radio automation/admin endpoint.
