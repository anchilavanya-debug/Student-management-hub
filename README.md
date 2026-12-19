# Smart Student Hub

A responsive Angular student management dashboard built to demonstrate practical Angular skills in an interview.

Live Project Link:
https://itsmeankita.github.io/StudentVerse/?


## Features
- Dashboard with student, attendance, and performance summaries
- Add, edit, delete, search, and filter student records
- Attendance tracking with present/absent status
- Marks entry and automatic grade calculation
- Student detail view and CSV export
- Data persistence with browser `localStorage`
- Responsive layout for desktop and mobile
- Demo data included on first launch

## Tech stack
Angular 22, TypeScript, HTML, CSS, Angular standalone components, FormsModule, browser localStorage.

## Run locally
```bash
npm install
npm start
```
Open `http://localhost:4200`.

## Production build
```bash
npm run build
```
The static build is generated under `dist/smart-student-hub/browser`.

## Deploy
### GitHub
1. Create a new public repository named `smart-student-hub`.
2. Extract this project and open its folder in VS Code.
3. Run `git init`, `git add .`, `git commit -m "Build Smart Student Hub"`.
4. Add your GitHub repository as `origin`, then run `git push -u origin main`.

### Live website with Vercel
1. Sign in to Vercel using GitHub.
2. Choose **Add New → Project** and import `smart-student-hub`.
3. Framework preset: **Angular**. Build command: `npm run build`.
4. Output directory: `dist/smart-student-hub/browser`.
5. Click **Deploy**. Vercel will provide your public website URL and redeploy after future GitHub pushes.

## Interview explanation
Smart Student Hub is a client-side student administration application. Angular components render the dashboard and student workflows. A service owns the student data and persists changes to localStorage, so refreshing the page does not erase edits. The UI uses template-driven forms, event binding, property binding, conditional rendering, list rendering, pipes/derived values, and TypeScript interfaces.

## Important
This is a front-end portfolio project. Data is stored in the current browser only; it is not a secure multi-user production database and does not include authentication or a backend API.
