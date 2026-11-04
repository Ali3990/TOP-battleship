# Webpack-template
A starter template for new projects: Webpack (dev server + prod build), HTML/CSS/JS scaffolding.

## Usage

Scaffold a new project (no git history carried over):

```
npx degit Ali3990/Webpack-template new-project-name
cd new-project-name
npm install
```

To copy the files into an existing (already-created) repo folder instead, target `.`:

```
npx degit Ali3990/Webpack-template .
npm install
```

If that repo was created with a README/license/`.gitignore` already in it, the directory won't be empty and degit will refuse — add `--force` to overwrite them.

> **Windows note:** if you see `tar snapshot download or extraction failed; falling back to git clone`, it's harmless (degit still completes via `git clone`) but usually caused by spaces in the destination path. Add `--mode=git` to skip the tarball step and avoid the warning entirely:
> ```
> npx degit Ali3990/Webpack-template . --mode=git
> ```

Then update `package.json`'s `name` and `description` fields for the new project (`author` is left as-is).

Available scripts:

| Command | Description |
| --- | --- |
| `npm run dev` | Start webpack-dev-server with live reload |
| `npm run build` | Build for production |

## Editing this template

Clone normally and push changes back to `origin`:

```
git clone git@github.com:Ali3990/Webpack-template.git
```

Testing environment:
Use the following command: `npm install --save-dev @babel/preset-env@^7`
Check the latest version if stable.