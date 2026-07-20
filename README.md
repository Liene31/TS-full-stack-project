# TS-full-stack-project

## Project setup

- create a new Node.js project

```
npm init
```

- install Express

```
npm i express
```

- add gitignore (shift + ctrl + p)
- install Typescript as a dev dependency, since it's needed only during development not in production ( -D flag for dev)

```
npm i -D typescript
```

- @types/express is a separate package that provides type definitions for express. TypeScript needs to know the "shape" of things like req, res, and app (what properties/methods they have) so it can give an autocomplete in editor and catch errors before the code is run. It as a dev dependency, meaning it's only needed while coding (for type-checking), not when the app actually runs in production.

```
npm i -D @types/express
```

- @tsconfig/node22 is a shared tsconfig.json base config, maintained by the TypeScript team, pre-tuned for projects running on Node.js 22. Instead of manually figuring out the "correct" TypeScript compiler settings (module system, target JS version, strictness, etc.) for Node 22, you just extend this package's config and get sensible defaults out of the box.

> Check which node to install with command node -v

```
npm i -D @tsconfig/node22
```

- create tsconfig.json and add below inside
  - "rootDir": "src" (my .ts source files live in the src folder)
  - "outDir": "dist" (when compiled, the resulting .js files go into the dist folder)

```
{
  "extends": "@tsconfig/node22/tsconfig.json",
  "compilerOptions": {
    "rootDir": "src",
    "outDir": "dist"
  }
}
```

- Node.js only understands JavaScript — it can't run .ts files directly
- "Compile" means: translate/convert my TypeScript code into plain JavaScript code (removing types, converting newer syntax if needed) — same logic, different language
- npx tsc does that translation — reads your .ts files from src/, converts them, and saves the .js result into dist/ (based on your rootDir/outDir config)

```
npx tsc
```

- Once I have plain .js files in dist/, Node can run them normally

```
node dist/server.js
```

- However, it's a cumbersome to run both commands each time you did a change in the code.

- Instead install below.

```
npm i -D tsx
```

- And update package.json
  - tsx watch :
    - compiles your TypeScript in memory, on the fly, just to run it
    - No dist/ folder is created, no .js files are saved anywhere (dist folder can be deleted)
    - Every time you save a .ts file, tsx quickly re-compiles just enough to restart and run it again — but it's temporary, only living in memory while the process runs

```
 "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  },
```

- add dist/ to gitignore

```
# Dependency directories
node_modules/
jspm_packages/
dist/
```

- Typical workflow :

```
npm run dev # while writing code (Runs TS directly, auto-restarts on save)
npm run build # when ready to deploy (Compiles TS → JS into dist/)
npm start # to run the production build (Runs the already-compiled JS)
```
