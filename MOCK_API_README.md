# Aires Policy - Local Mock API

This version contains a local mock API intended for development when the Aires API servers are unavailable.

## Run

1. Install the Angular project's dependencies as usual.
2. Start the mock API in one terminal:

   npm run mock-api

   Default: http://localhost:7005

3. Start Angular in another terminal.

The mock server includes sample policy/company/benefit/menu data and handles the main policy endpoints.
Unknown GET endpoints return `[]` instead of hanging, which helps avoid spinner states during development.

## Switching the Angular API URL

Point the development environment/API base URL to:

http://localhost:7005

If your existing application uses a different base path, keep that path and change only the host/port to localhost:7005.

## Important

This is development/test data. It is not a replacement for production Aires data.
The mock response shapes are designed to unblock the UI and can be expanded as additional API calls are discovered.
