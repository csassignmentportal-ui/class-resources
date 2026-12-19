# ClassGroups — starter prototype

This is Phase 1 of an independent class group-registration platform.

## Run locally
1. Download and extract the ZIP.
2. Open the folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

## Current functionality
- Responsive landing page.
- Class portal request form.
- Browser-side required-field validation.
- Demo confirmation after submission.

## Important limitation
The form does **not** send, save, or approve requests. It is a frontend prototype only. Do not enter real student or personal information into this demo.

## Planned architecture
- Frontend: HTML, CSS, JavaScript.
- Backend/database: Supabase (PostgreSQL).
- Authentication: Supabase Auth with role-based authorization.
- Hosting: Vercel.
- Workflow: class representative submits a request → Super Admin reviews and approves → class portal is activated → class admin uploads a roster → students register.

## Security requirements for later phases
- Never place a Supabase service-role key in browser code.
- Enforce permissions and registration rules on the server/database, not only in JavaScript.
- Use row-level security and separate data by class portal.
- Validate uploaded CSV/XLSX roster data and prevent duplicate index numbers within a portal.
- Collect only necessary student data and restrict access to it.
