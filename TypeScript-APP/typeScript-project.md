# TypeScript with Docker

## Build and run
1. From the repository root, run `cd TypeScript-APP`. Only Docker is required locally.
2. Build the image with `docker build -t ts-app-new .`.
3. Start the container with `docker run --rm -p 8000:8000 ts-app-new`.
4. Open [localhost:8000](http://localhost:8000/). Press `Ctrl+C` to stop.
    - Port 8000 busy? Use `-p 8080:8000` and open [localhost:8080](http://localhost:8080/).
    - After source changes, rebuild the image and start a new container.

## Multi-stage [Dockerfile](Dockerfile)
1. `base` -> use Node 24 Alpine, set `WORKDIR /home/app` and copy `package*.json`.
2. `builder` -> compile TypeScript inside Docker.
    - `npm ci` -> install locked dependencies, including TypeScript.
    - `npm run build` -> compile `src/` to `dist/` using `tsconfig.json`.
3. `runner` -> start from `base` and copy `/home/app/dist` from `builder`.
    - `npm ci --omit=dev` -> install production dependencies only.
    - `npm start` -> run `node dist/index.js` on port 8000 by default.

## Type check inside Docker
```bash
docker build --target builder -t ts-builder .
docker run --rm ts-builder npm run typecheck
```

## Common errors
- `base:latest pull access denied` -> declare `AS base` before `FROM base`. Docker treats an unknown stage name as an image to pull.
- `Missing script: install` -> use `npm ci`. `npm run install` looks for an npm script.
- `/home/build/dist` missing -> use `/home/app/dist` to match the builder's working directory.
