# Chinese Cuisine — Unit 1 MCQ Practice

A static, mobile-friendly interactive quiz website for **BHA 501 – International Cuisine I (Theory), Unit 1: Introduction to Chinese Cuisine**.

## Features
- 45 multiple-choice questions across the unit
- Topic-wise practice and full-unit practice
- Practice mode with instant feedback and explanations
- Test mode with results at the end
- Random or syllabus-order questions
- Score summary and answer review
- Best score saved in the browser using local storage
- No backend, database, account, or API key required

## Run locally
Open `index.html` in a modern browser. For a local server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish free with GitHub Pages
1. Sign in to GitHub and create a new **public** repository, for example `chinese-cuisine-unit1-quiz`.
2. Upload all files from this folder (`index.html`, `styles.css`, `questions.js`, `app.js`, and this README).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to publish. Your site URL will look like:
   `https://YOUR-USERNAME.github.io/chinese-cuisine-unit1-quiz/`

## Editing questions
Edit `questions.js`. Each question has:
- `category`: topic label
- `q`: question text
- `options`: four answer choices
- `answer`: zero-based index of the correct option (0–3)
- `why`: explanation shown to the learner

## Source basis
Questions are based on the uploaded **UNIT 1 Introduction to Chinese Cuisine.pdf**, including geography and regional identity, the eight regional cuisines, history and culture, regional staples, tools and techniques, specialty ingredients, Chinese hot pot, dim sum, and popular dishes.

The website is a practice aid, not an official examination or grading system.
