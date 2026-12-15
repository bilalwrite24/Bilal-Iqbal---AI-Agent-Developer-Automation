# Bilal Iqbal — AI Agent Developer Portfolio & MATH 461 Interactive ML Academy

A production React 19, TypeScript, Tailwind CSS 4, Motion 12, and Three.js portfolio and interactive **MATH 461 Machine Learning Academy** authored for **Bilal Iqbal** (AI Agent Developer, AI Automation Specialist, Top Rated Freelancer, and MSc Mathematics candidate at Bahauddin Zakariya University, Multan).

---

## Core Architecture

- **Portfolio Layer (`src/components/`)**:
  - **Hero & Top Rated Credentials**: Obsidian `#0C0C0C` canvas, `Kanit` display typography, verified experience counters (`4+ Years`, `50+ Freelance Platform Projects`, `100+ Direct Projects`), and Bilal's portrait.
  - **Scroll-Driven Marquee & Sticky Project Stack**: Dual-row opposite-direction `ScrollMarquee` and `StickyProjectCard` showcase covering all 5 verified portfolio builds (`Practical AI Lead Finder`, `PropelMatch AI Agent`, `AI Lead Research Agent`, `AI Business Automation`, and `SEO & Digital Marketing Portfolio`).
  - **About + Three.js 3D Lattice**: Character-by-character scroll reveal alongside an interactive Three.js eigenvector manifold.
  - **Editorial Services (`01`–`06`) + Scope & Earning Calculator**: Crisp light-contrast services section paired with illustrative pricing tiers, earning scenarios, and transparency disclaimers.
  - **Education & Experience + Interactive AI Assistant**: MSc Mathematics at BZU Multan, IP Services / Bypassline / PropelMatch experience, `EditConfigModal` (`localStorage`), and `BilalChatbot` backed by `/api/chat` (`@google/genai` with graceful client/server fallback).
- **MATH 461 Interactive Machine Learning Academy (`src/ml/` & `src/components/academy/`)**:
  - **Pure TypeScript ML Computation Engine (`src/ml/mlMath.ts`)**: Deterministic in-browser implementations for Euclidean/Manhattan distances, OLS & Gradient Descent Linear Regression, Logistic Regression, Linear SVM, Gaussian Naive Bayes, Decision Trees (Gini/Entropy), Random Forests, 2D PCA eigendecomposition, 3D Swiss Roll + MDS/Isomap/LLE embeddings, k-Means clustering, and Haar sliding-window face scoring.
  - **All 19 Mandatory Syllabus Topics (`src/ml/syllabusData.ts`)**:
    - *Foundations (1–8)*: Intro to ML, Mathematical Foundations, Data Representation, Scikit-Learn Pipelines, Data Acquisition & Web Scraping, Data Wrangling & Scaling, Feature Engineering, Model Training & Validation.
    - *Supervised Learning (9–15)*: kNN, Naive Bayes, Linear Regression, Logistic Regression, Support Vector Machines, Decision Trees, Random Forests.
    - *Unsupervised Learning (16–18)*: PCA, Manifold Learning (MDS, Isomap, LLE), k-Means Clustering.
    - *Integrated Application (19)*: Face Detection Pipeline.
  - **Interactive Laboratories (`LabsHub.tsx` & `ThreeVisualizations.tsx`)**:
    - 10 interactive 2D plots + **5 interactive Three.js 3D scenes** (3D Regression Plane, 3D SVM Margin Slabs, 3D PCA Covariance Ellipsoid, 3D Swiss Roll Manifold, 3D k-Means Centroids) with orbit & zoom.
    - 8 step-by-step algorithm animations (Play/Pause/Step/Reset).
    - 10 parameter simulations, 10 What-If scenarios, and an Algorithm Comparison Workbench separating Classification from Regression metrics.
  - **5 Functional Digital Artifacts (`DigitalArtifactsHub.tsx`)**: Student Performance Predictor, Customer Segmentation Studio, House Price Estimator, Spam/News Classifier, and Preprocessing & Model Evaluation Workbench.
  - **Datasets, Python Snippets, Assessment & Semester Project**: 3 open-source datasets, 11 Scikit-learn reference code examples, 32 instant-feedback assessment questions with `localStorage` tracking, and a 9-stage End-to-End B2B Prospect Qualification Semester Project.

---

## Dataset Citations & Licenses

1. **Palmer Penguins Morphometrics** — Gorman, Williams & Fraser (2014), CC0 1.0 Public Domain.
2. **California Housing Census Subset** — Pace & Barry (1997), StatLib / `scikit-learn`, Public Academic License.
3. **UCI SMS Spam Collection** — Almeida & Hidalgo (2012), UCI Machine Learning Repository, Open Academic Benchmark License.

---

## Development, Testing & Deployment

```bash
# Install dependencies
npm install

# Run pure TypeScript ML unit tests (13 tests via node:test)
npx --yes tsx --test src/ml/mlMath.test.ts

# Type-check & run development server (Express + Vite on port 3000)
npm run lint
npm run start

# Build production bundle (creates dist/, dist/404.html, .nojekyll, dist-assets/, and docs/ for GitHub Pages)
npm run build
```

- **Vercel Deployment**: Uses `/` base path automatically when `VERCEL` env var is present; exposes serverless `/api/chat.ts` (uses `GEMINI_API_KEY` on server).
- **GitHub Pages Deployment**: Uses `/Bilal-Iqbal---AI-Agent-Developer-Automation/` base path and falls back cleanly to client-side knowledge responses when static-hosted without serverless routes.

---

## AI Usage Disclosure & Original Contribution Statement

- **Original Mathematical & Software Engineering**: Pure TypeScript ML computation modules (`src/ml/mlMath.ts`), test assertions (`src/ml/mlMath.test.ts`), interactive 2D/3D Three.js visualization geometry, pedagogical curriculum authoring, and domain integration linking MSc Mathematics with Bilal Iqbal's B2B ICP scoring systems (`Practical AI Lead Finder`, `PropelMatch AI Agent`).
- **AI Assistance**: AI tooling was utilized to accelerate UI scaffolding, component refactoring, and generated dark-mode project preview illustrations (`src/assets/images/`). All numerical calculations and model behaviors run deterministically in TypeScript without fabricated statistics or unverified client claims.
