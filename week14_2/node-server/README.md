# Node.js HTTP Server — Week 14.2

Author: Saurav Luitel  
Student ID: 202537255

## Run locally

Open a terminal in this folder and run:

```bash
npm install
npm start
```

Then visit `http://localhost:3000`.

## Routes

- `/` — welcome text
- `/time` — current server time
- `/data` — JSON student/course data
- `/projects` — JSON project data
- Other paths — 404 response

**Deployment note:** GitHub Pages only serves static files. It cannot execute `server.js`. To make these API routes public, deploy this `node-server` folder to a Node.js hosting provider (for example, Render) and update the front-end/API origin accordingly.
