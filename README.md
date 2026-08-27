# TaskFlow — Angular To-Do App

A modern and responsive task management application built with Angular. TaskFlow
helps users organise daily work, set priorities and due dates, track progress,
and keep their tasks available between browser sessions.

## Live demo

[Open TaskFlow](https://ekotsoni-3w.github.io/angular-todo-app/)

> The demo becomes available after GitHub Pages is enabled for this repository.

## Features

- Create tasks with a priority and an optional due date
- Mark tasks as active or completed
- Edit and delete individual tasks
- Search tasks instantly by title
- Filter by all, active, or completed tasks
- View live task statistics and completion progress
- Identify overdue tasks visually
- Clear all completed tasks in one action
- Persist tasks in browser `localStorage`
- Use the application comfortably on desktop, tablet, and mobile
- Navigate with accessible labels, focus states, and semantic controls

## Built with

- Angular 21 standalone components
- TypeScript
- Angular Signals and computed state
- Template-driven forms
- Modern Angular control flow (`@if`, `@for`)
- CSS Grid, Flexbox, and responsive media queries
- Browser Local Storage API
- Vitest and Angular TestBed
- GitHub Actions and GitHub Pages

## Project structure

```text
src/app/
├── models/
│   └── todo-task.model.ts
├── services/
│   ├── task-storage.service.ts
│   └── task-storage.service.spec.ts
├── todo/
│   ├── todo.ts
│   ├── todo.html
│   ├── todo.css
│   └── todo.spec.ts
├── app.ts
├── app.html
└── app.spec.ts
```

## Getting started

### Prerequisites

- Node.js 22 or later
- npm 11 or later

### Installation

```bash
git clone https://github.com/ekotsoni-3w/angular-todo-app.git
cd angular-todo-app
npm install
npm start
```

Open `http://localhost:4200/` in your browser. The development server reloads
automatically when source files change.

## Available scripts

```bash
npm start       # Start the local development server
npm test        # Run the unit tests in watch mode
npm run test:ci # Run the unit tests once
npm run build   # Create an optimised production build
```

## Testing

The test suite covers application creation, task creation and validation, task
completion and deletion, as well as local-storage persistence and invalid-data
handling.

```bash
npm run test:ci
```

## Deployment

Every push to `main` runs the automated GitHub Actions workflow. The workflow
installs dependencies, runs the tests, builds the production application, and
deploys the result to GitHub Pages.

## What I practised

This project demonstrates component-based UI development, reactive state with
signals, typed data modelling, separation of storage concerns, form handling,
browser persistence, responsive design, accessibility, unit testing, and CI/CD.

## Author

Developed by [ekotsoni-3w](https://github.com/ekotsoni-3w) as part of a web
development portfolio.
