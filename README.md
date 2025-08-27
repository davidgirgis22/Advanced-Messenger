# Project (Docker-less version)

This version has been prepared so you can run without Docker or Redis. It uses in-memory shim replacements for Redis packages for local development only.

How to run locally (no Docker):
1. Install Node.js 18+
2. Unzip the project and open a terminal in the backend folder
   cd path/to/project/backend
3. Copy .env.example to .env and fill in your Supabase & S3 keys
4. Run:
   npm install
   npm run start:dev
5. The backend should run on localhost; check logs for port.

Deploy to Render (no Docker):
- Push this repo to GitHub and connect to Render. Set the build & start commands to build/start the backend (see README in backend folder). Add environment variables in Render's settings.

Notes:
- The in-memory shim is only for single-instance/local testing. For production, use a managed Redis service and restore the original Redis package.
- Shim files added: backend/node_modules/ioredis/index.js, backend/node_modules/redis/index.js, backend/node_modules/@upstash/redis/index.js
