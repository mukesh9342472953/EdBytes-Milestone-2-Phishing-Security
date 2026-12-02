# Everyday Security & Phishing Checks (Milestone 2)

A responsive, view-only cybersecurity awareness report website and accompanying documentation built for **Milestone 2** of the EdBytes internship.

## Project Overview

This project analyzes the three fictional phishing/security scenarios provided in the starter pack, explains why suspicious clues indicate risk without serving as absolute proof on their own, presents five interactive personal-security actions, promotes practical *Think Before You Click* habits, and documents normal and boundary/failure verification tests using dummy data only.

## Folder Structure

```text
Milestone-2-Phishing-Security/
│
├── index.html                  # Responsive cybersecurity awareness report webpage
├── css/
│   └── style.css               # Dark navy & blue theme styles and responsive layout
├── js/
│   └── script.js               # Mobile menu toggle, interactive checklist & dummy test runner
├── report/
│   └── security-report.md      # Standalone Markdown cybersecurity report
├── README.md                   # Project overview, setup, and publishing instructions
└── TESTING.md                  # Normal and boundary/failure test case documentation
```

## How to Open the Website

### Option 1: Open Directly in a Browser
1. Open the `Milestone-2-Phishing-Security` folder.
2. Double-click `index.html` to open it in your default web browser (Chrome, Edge, Firefox, or Safari).

### Option 2: Run with a Local Static Server (Recommended for Testing)
From inside the `Milestone-2-Phishing-Security` directory, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Technologies Used

- **HTML5** — Semantic structure and accessible landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`).
- **CSS3** — Custom properties, CSS Grid, Flexbox, smooth scrolling, and responsive media queries with a dark navy and blue palette.
- **Vanilla JavaScript (ES6)** — Mobile navigation menu, active section highlighting, persistent local checklist progress (`localStorage`), and interactive dummy test-case runner.
- **Markdown** — Standalone technical report (`report/security-report.md`) and testing documentation (`TESTING.md`).

## Privacy & Safety Note

All examples and test cases use fictional starter-pack scenarios and dummy values only. No real passwords, tokens, accounts, or personal data are stored or included anywhere in this project.
