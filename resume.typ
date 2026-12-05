#import "@preview/basic-resume:0.2.9": *

// Canonical one-page resume. Detailed project and experience notes live in the portfolio.
#show: resume.with(
  author: "Albaraa I. Alsmail",
  location: "Rif Dimashq, Syria",
  email: "albaraa.i.alsmail@gmail.com",
  phone: "+963 988 527682",
  font: "Times New Roman",
  font-size: 12pt,
  author-font-size: 24pt,
  paper: "a4",
)

#set text(hyphenate: false)
#set par(justify: false, leading: 0.55em, spacing: 0.45em)
#set list(indent: 8pt, body-indent: 5pt, tight: false, spacing: 5pt)
#show heading.where(level: 2): it => block(
  above: 10pt, below: 5pt, sticky: true, width: 100%,
  inset: (bottom: 3pt), stroke: (bottom: 0.4pt),
)[
  #text(size: 12pt, weight: "bold")[#upper(it.body)]
]

#let entry(title, dates, subtitle: none) = block(above: 7pt, below: 4pt, sticky: true)[
  *#title* #h(1fr) #dates
  #if subtitle != none [\ #subtitle]
]

#text(weight: "bold")[AI Engineer | Applied AI, LLMs & Full-Stack Development]
\
#link("https://chikobara.github.io")[chikobara.github.io]
 | #link("https://github.com/Chikobara")[github.com/Chikobara]
 | #link("https://linkedin.com/in/albaraa-alsmail")[linkedin.com/in/albaraa-alsmail]

== Professional Summary
AI engineer and AI office manager building local LLM applications, retrieval-augmented generation (RAG) pipelines, and bilingual healthcare tools. Experience in model evaluation, local inference optimization, and full-stack development.

== Professional Experience
#entry(
  "AI Engineer & AI Office Manager", "Apr 2026 - Present",
  subtitle: [Public-sector healthcare organization | Damascus, Syria],
)

- Lead technical work with medical and VR teams; built an LLM-backed clinical simulation platform for bilingual OSCE training using Python, FastAPI, and SQLite.
- Built and evaluated a medical PDF-to-RAG pipeline with PyMuPDF and structured chunking; tested long-context performance and retrieval in Arabic.
- Fine-tuned models with QLoRA and optimized local inference with CUDA and GGUF quantization.
- Contribute to a healthcare voice system; built an OpenEMR patient referral module with access controls and a right-to-left interface.

== Technical Skills
*Programming:* Python, TypeScript/JavaScript, SQL, Bash, PHP. \
*AI/ML:* PyTorch, TensorFlow, Hugging Face Transformers, scikit-learn, RAG, Qdrant, QLoRA. \
*Web & deployment:* FastAPI, React, Next.js, REST APIs, SQLite, Docker, Linux, Git, CUDA.

== Selected Projects
#entry(
  [LUMOS | AI Developer & Researcher | #link("https://github.com/Chikobara/Lumos")[GitHub]],
  "Oct 2024 - Present",
)
- Built an ML pipeline to classify exoplanet biosignatures from noisy synthetic spectra; continue evaluating reliability under weak-signal conditions.
- *First place among Al-Sham Private University projects*, FMEE Exhibition 2025.

#entry("Safarti | Full-Stack Project", "Sep 2026 - Present")
- Built an interactive intercity bus booking prototype with shared seat inventory, simulated payments, and QR tickets. Full-stack implementation is planned.

#entry("Mojaz AI | Full-Stack AI Developer", "Mar 2026 - Present")
- Built an Arabic and English AI newsletter app with text-to-speech and saved generation history.

#entry(
  [Memoir | Full-Stack AI Developer | #link("https://github.com/Chikobara/Memoir-App")[GitHub]],
  "Jul 2024 - Sep 2024",
)
- Contributed to an open-source note-taking app using Next.js, TypeScript, and Electron, with Convex real-time synchronization and a Gemini-powered chatbot.

== Education
#entry(
  "Al-Sham Private University", "Sep 2021 - Sep 2025",
  subtitle: [Bachelor's in Information Technology Engineering | AI specialization],
)
Completed the five-year curriculum in four years.

== Affiliations & Credentials
#entry("AI Researcher, Syrian Astronomical Society", "Nov 2026 - Present")
#entry([#link("https://coursera.org/verify/O8V2EE8WCBV5")[Machine Learning with Python] | IBM], "Jan 2025")

== Languages
*Arabic:* Native. *English:* CEFR B2; Duolingo English Test: 115/160. #link("https://certs.duolingo.com/2ljdx1lswa4g8p5k")[Score report]
