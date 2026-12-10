# APPSC Group 1 Hub

A free, static study site for APPSC Group-I (Notification 07/2026). It maps the official syllabus across History, Polity, Economy, Geography, Science & Environment, Aptitude, Essay and the qualifying Telugu/English papers, with topper-style notes, official question papers, practice quizzes and exam updates.

## What's on the site
- **Exam Info** (`exam.html`): notification timeline, pattern, countdown and a 45-day Prelims plan.
- **Subjects** (`subjects/`): a roadmap per subject; each topic page lives in `topics/<subject>/`.
- **PYQs** (`pyqs/`): direct links to every Group-I paper in the APPSC archive.
- **Practice** (`practice/`): quizzes built automatically from the MCQs on topic pages.
- **Search** (`search.html`) and a **Mark as done** progress tracker (saved in the browser).

## Editing
Plain HTML/CSS/JS, no build step needed to view. After adding, renaming or editing pages, run:

    python3 tools/normalize.py

It applies the shared menu, footer, breadcrumbs and previous/next links, rebuilds the practice quizzes and refreshes `js/search-index.json`. Search needs the site served over HTTP (for example GitHub Pages), not opened as a local file.

## Content rules
- Only questions verified against an official APPSC paper and key may be labelled **PYQ**. Everything else is labelled **practice**.
- Exam dates and vacancies must be checked against [portal-psc.ap.gov.in](https://portal-psc.ap.gov.in/) before publishing.
