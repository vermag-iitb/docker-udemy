# Node.js and Express setup

## Run the existing app

Install Node.js with npm. From the repository root in Git Bash, run the following commands. If you are already in `NODE-APP`, skip the `cd` command.

```bash
node --version
npm --version
cd NODE-APP
npm ci
npm start
```

`npm ci` installs the versions recorded in `package-lock.json`. It replaces any existing `node_modules` directory. You only need to repeat this step when dependencies change or are missing.

Keep the server running and open [http://localhost:8000/](http://localhost:8000/) in a browser. The `GET /` route should return HTTP 200 with this JSON response.

```json
{
  "status": "Success",
  "message": "Hello from express server"
}
```

Press **Ctrl+C** to stop the server. To use a different port for one run in Git Bash, run `PORT=3000 node index.js` and open [http://localhost:3000/](http://localhost:3000/).

## Set up a new project from scratch

These steps explain how this project was created. Skip them when running the existing app.

```bash
mkdir NODE-APP
cd NODE-APP
npm init -y
npm install express
npm pkg set 'scripts.start=node index.js'
```

1. `npm init -y` creates `package.json` with default values.
2. `npm install express` adds Express to `dependencies`, writes `package-lock.json`, and installs packages in `node_modules/`. npm creates these files and directories for you.
3. Create [index.js](./index.js) with the server code shown in the linked file. The `start` script lets you run `npm start` as a shortcut for `node index.js`. The `main` field alone does not define this script.

Commit `index.js`, `package.json`, and `package-lock.json` to Git. Leave `node_modules/` out of version control.

## Troubleshooting

- **`ERR_INVALID_PACKAGE_CONFIG`** means Node.js could not read the package configuration. An empty `package.json` is invalid JSON. Restore the tracked file for an existing project. For a new project with a blank file, save `{}` before running `npm init -y`.
- **`Cannot find module 'expire'`** comes from a typo in the import. Use `const express = require("express");`. If the missing module is `express`, run `npm ci` inside this project's `NODE-APP` directory.
- **Invalid port** can occur with `+process.env.PORT ?? 8000`. When `PORT` is unset, unary `+` converts `undefined` to `NaN`, and `??` only falls back for `null` or `undefined`. Use `Number(process.env.PORT ?? 8000)` to choose the default before converting to a number.
- **`bash: [200~~: command not found`** indicates extra characters were pasted into Git Bash. Press **Ctrl+C** and type only the command, without the prompt or Markdown backticks.

## Create custom image
1. Dependencies: 
    - NODE (v26.15.0)
    - NPM (11.21.3)
    - Setup scripts and commands
2. Setup: 
    - Create Dockerfile