# ScholarAid India (MVP Website)

A lightweight website MVP to help low-income Indian students:
- find matching scholarships and government education schemes,
- estimate college cost after aid,
- and follow step-by-step application guidance in multiple Indian languages.

## Features

- Eligibility quiz with key criteria (state, income, category, marks, gender, minority, disability)
- Rule-based matching and ranking of scholarship/scheme options
- Estimated annual and total course cost after likely aid
- Top recommendation with required documents and application steps
- Multilingual interface (English, Hindi, Bengali, Marathi, Tamil, Telugu, Kannada, Gujarati)

## Project Structure

- `index.html` - app layout
- `styles.css` - styling
- `src/app.js` - quiz, eligibility logic, ranking, estimator, rendering
- `src/i18n.js` - UI translations and localized labels
- `data/schemes.js` - scheme data and rule inputs

## Run Locally

### Option 1: Open directly

Open `index.html` in your browser.

### Option 2: Start a local static server (recommended)

From this folder:

```powershell
npx serve .
```

Then open the URL shown in terminal (usually `http://localhost:3000`).

## Notes

- This is an MVP with sample scheme data and simplified rule logic.
- Before production launch, add a verified scheme ingestion/update pipeline and policy review checks.

