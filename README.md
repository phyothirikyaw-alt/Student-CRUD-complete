# Student CRUD — complete standalone source

React + TypeScript + Vite + Tailwind CSS + shadcn/ui (included, customized component source) + Zod. Frontend only; browser LocalStorage, no database or backend.

## Windows setup
1. Extract the ZIP. Open the `student-crud-complete` folder (the one containing package.json) in VS Code.
2. Use Node.js 22 LTS or newer. Check `node -v` and `npm.cmd -v`.
3. In the VS Code terminal, run `npm.cmd install` (internet required once).
4. Run `npm.cmd run dev` and open the Local URL printed by Vite (usually http://localhost:5173).
5. To stop, press Ctrl+C. For production build run `npm.cmd run build`.

No shadcn init, create-vite, or separate Zod install is required. Dependencies are declared in package.json. node_modules is not included. If installation fails, check internet connectivity and Node version.

## Files
- src/schemas/studentSchema.ts: all Zod schemas and inferred types
- src/components/StudentForm.tsx: create/edit and validation errors
- src/components/StudentTable.tsx: list/edit/delete actions
- src/components/ui: customized local shadcn UI components
- src/lib/studentStorage.ts: LocalStorage persistence
- src/App.tsx: CRUD/search/dashboard
- components.json, vite.config.ts, tailwind.config.cjs, tsconfig.json: setup

## Manual tests
Add a valid student (Aung Aung, aung@example.com, 09123456789, N5). Submit empty/invalid fields and check messages. Edit course to N4. Search by name. Reload to confirm data remains. Delete and confirm. Check the empty list. Data is stored on this browser and origin, not synced across devices.

UI component architecture adapted from shadcn/ui (MIT): https://github.com/shadcn-ui/ui ; https://v3.shadcn.com/docs/installation/manual .

Validation note: dependencies must be installed to run the build. This package was statically checked, but dependency download and browser execution were unavailable in the authoring environment.
