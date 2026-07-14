# Placement Management System

This React + Vite project demonstrates Local Storage and Session Storage persistence with a complete CRUD interface for managing student records.

## Features Implemented

- Login persistence using `Local Storage`. Users remain authenticated after browser refresh.
- Theme persistence for Light/Dark mode using `Local Storage`.
- Student record management with Create, Read, Update, and Delete operations.
- Dynamic table rendering with search and filtering.
- Session Storage for temporary data such as last visited page and current search keyword.
- Undo delete support for the most recently removed record.
- Recent activity panel that tracks login, navigation, CRUD actions, and theme changes.

## How it works

- Login details are saved in `localStorage` under the key `pms_login`.
- Theme preference is saved under `pms_theme`.
- Student records are saved under `pms_students`.
- Session values are stored under `pms_lastPage` and `pms_search`.
- The dashboard automatically loads persisted data on startup.

## Usage

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the app in the browser.

4. Login with any email and password to simulate a persistent session.

5. Add, edit, delete, and search student records.

## Learning outcomes

- Practical use of `localStorage` for login and application data persistence.
- Use of `sessionStorage` for temporary session-only data.
- Full client-side CRUD workflow with immediate UI updates.
- Responsive dashboard design with Light/Dark theme support.

## Notes

- All sample data and behavior are generated in code, so no backend is required.
- The project is built as a single-page React app with state-driven routing behavior.
