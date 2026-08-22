# Medicina — University of Tuzla Faculty of Medicine

Interactive medical curriculum platform covering all 6 years of the medical program at the University of Tuzla (Univerzitet u Tuzli — Medicinski fakultet), following the Bologna Process with 360 ECTS credits.

## Features

- **6 years of medical education** — from foundational sciences to clinical practice
- **43 subjects** with complete curriculum data for each
- **Subject detail pages** — topics covered, learning outcomes, key textbooks, exam format, weekly hours breakdown
- **Global search** — search across all subjects, topics, and textbooks (press `/` to focus)
- **Keyboard shortcuts** — `1-6` to switch years, `Esc` to go back, `/` to search
- **Clean clinical UI** — dark theme, medical aesthetic, fully responsive

## Curriculum Overview

| Year | Subtitle | Subjects | ECTS |
|------|----------|----------|------|
| 1 | Medical Foundations | 7 | 60 |
| 2 | Basic Medical Sciences | 8 | 60 |
| 3 | Pathological Sciences & Propedeutics | 7 | 60 |
| 4 | Clinical Sciences I | 7 | 60 |
| 5 | Clinical Sciences II | 8 | 60 |
| 6 | Integration & Preparation for Practice | 6 | 60 |
| **Total** | | **43** | **360** |

## Year 1 — Medical Foundations
Human Anatomy I, Histology & Embryology, Medical Chemistry, Medical Biology, Medical Physics, Medical Latin & Terminology, Introduction to Medicine & Communication

## Year 2 — Basic Medical Sciences
Human Anatomy II, Human Physiology, Medical Biochemistry, Microbiology & Parasitology, Immunology, Medical Psychology, Medical Sociology, Medical Genetics

## Year 3 — Pathological Sciences & Propedeutics
General Pathology, Pathophysiology, Pharmacology, Propedeutics of Internal Medicine, Propedeutics of Surgery, Medical Ethics & Law, Biostatistics & Epidemiology

## Year 4 — Clinical Sciences I
Internal Medicine, Surgery, Radiology & Diagnostic Imaging, Emergency Medicine, Infectious Diseases, Dermatology & Venereology, Psychiatry

## Year 5 — Clinical Sciences II
Internal Medicine — Advanced, Surgery — Subspecialties, Pediatrics, Gynecology & Obstetrics, Neurology, Ophthalmology, Otorhinolaryngology (ENT), Oncology

## Year 6 — Integration & Preparation for Practice
Family Medicine & Primary Care, Forensic Medicine & Medical Law, Public Health & Preventive Medicine, Clinical Electives & Clerkships, Research Methods in Medicine, State Examination Preparation

## Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Opens at **http://localhost:3000**

## Project Structure

```
├── index.html                 # Entry point
├── src/
│   ├── app.js                 # Main application logic
│   ├── styles.css             # Clinical dark theme
│   └── data/
│       └── curriculum.js      # Complete 6-year curriculum data
├── public/
│   ├── brain.glb              # 3D brain model (optional)
│   └── brain-regions.json     # Brain region metadata
├── scripts/
│   └── convert_z_anatomy.py   # Blender conversion script
└── README.md
```

## Customizing Content

All curriculum data lives in `src/data/curriculum.js`. Each subject has:
- `name`, `nameLatin` — official names
- `topics` — array of topics covered
- `learningOutcomes` — what students will learn
- `keyTextbooks` — recommended textbooks
- `examFormat` — how the subject is assessed
- `hours` — weekly breakdown (lecture, practice, lab)
- `credits` — ECTS value

Edit the JSON directly to add, remove, or modify subjects — no code changes needed.

## Tech Stack

- **Vanilla JS** (ES modules)
- **Vite** for dev server and build
- No framework dependency — pure DOM manipulation
