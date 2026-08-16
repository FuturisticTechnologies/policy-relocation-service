# Remote API setup

The Angular default/development environments are now configured to use one remote API URL.

After deploying `aires-policy-api`, replace `YOUR-RENDER-SERVICE.onrender.com` in:
- `src/environments/environment.ts`
- `src/environments/environment.dev.ts`

Use the exact HTTPS URL Render gives you.

Then run:
`npm install`
`npm start`

For the development configuration:
`npm run start:dev`

The Angular app and API must both be served over HTTPS when hosted remotely, otherwise the browser may block mixed content.
