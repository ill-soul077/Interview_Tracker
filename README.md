# CS Prep & Research Studio

A structured, local-first roadmap, Pomodoro "Forest" timer and sprint scheduler for **Phase 1: SWE & Bangladesh CSE Lecturer Interview Preparation** and **Phase 2: AI/ML & Cybersecurity/Privacy/Cryptography Research**.

## Key Highlights
- **Direct Auto-Expanded Deep Links (`?open=`):** Every TakeUForward topic button opens the exact module/subtopic already expanded on `takeuforward.org`, paired with a concise **"Read on TUF"** checklist so you skip filler rows. No duplicate TUF checklist is kept inside the app.
- **Phase 1 → Phase 2 Progression:**
  - **Phase 1 (`107` topics · `16` subjects):** Shared Core, SWE Interviews, and BD CSE Lecturer tracks ranked into *Must-Do Essentials*, *Study Next*, and *Selective / Advanced*.
  - **Phase 2 (`28` topics · `6` subjects):** Paper reading & experimental rigor, Math for AI & Crypto, Deep Learning & Computer Vision, NLP/Transformers/LLMs, Cryptography & Systems Security, Differential Privacy & Adversarial AI Security.
- **Saved YouTube lectures:** the 12 videos from the *BRACU Viva* playlist (TOC, Compiler Design, OS, DBMS, Discrete Math, SE, OOP, DS & Algo) are attached to the matching topics.
- **Focus Forest (Pomodoro):** plant a tree per focus session (5 species, 25/45/60/90 min, short/long breaks). Time is tracked by wall-clock so it stays accurate while you read in another tab. Weekly bar chart, monthly calendar heatmap, and per-topic time invested.
- **Planly-style 7-day sprints:** daily study budget, rest day, and one-click "Missed a day? Rebalance".
- **Spaced repetition & quizzes:** `270` active-recall questions (`2` per topic) with `1 → 7 → 21 → 45 day` reviews.
- **Local-first:** progress lives in your browser (`localStorage`); export/import/reset via *Progress backup*.

## Run Locally
Double-click `start_server.bat` on Windows, or run:
```bash
python server.py
```
Then open `http://127.0.0.1:8173`.

## Free Static Hosting (GitHub Pages)
Pure vanilla HTML/CSS/ES modules, no build step. Enable **Settings → Pages → Deploy from `main` branch (`/root`)**.
