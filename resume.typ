#import "@preview/basic-resume:0.2.9": *

// General AI-engineering resume. Tailor selected skills/projects to each role.
// The employer is described by sector; do not substitute a different employer.
#let name = "Albaraa I. Alsmail"
#let email = "albaraa.i.alsmail@gmail.com"

#set page(
  footer: context align(right, text(size: 8pt, fill: rgb("#666666"))[
    #name | #counter(page).display("1")
  ]),
)

#show: resume.with(
  author: name,
  location: "Rif Dimashq, Syria",
  email: email,
  phone: "+963 988 527682",
  font: "Arial",
  font-size: 11pt,
  author-font-size: 24pt,
  paper: "a4",
)

#set text(hyphenate: false)
#set par(justify: false, leading: 0.58em, spacing: 0.55em)
#set list(indent: 10pt, body-indent: 5pt, tight: false, spacing: 4pt)
#show heading.where(level: 2): it => block(
  above: 13pt, below: 7pt, sticky: true, width: 100%,
  inset: (bottom: 4pt), stroke: (bottom: 0.4pt),
)[
  #text(size: 11pt, weight: "bold")[#upper(it.body)]
]

// Short headings and separate link/detail lines avoid collisions with dates.
#let entry(title, dates, subtitle: none) = block(above: 9pt, below: 5pt, sticky: true)[
  *#title* #h(1fr) #text(size: 10pt)[#dates]
  #if subtitle != none [\ #text(size: 10.5pt)[#subtitle]]
]

#text(weight: "bold")[AI Engineer | Applied AI, LLMs & Full-Stack Development]
\
#link("https://chikobara.github.io")[chikobara.github.io]
 | #link("https://github.com/Chikobara")[github.com/Chikobara]
 | #link("https://linkedin.com/in/albaraa-alsmail")[linkedin.com/in/albaraa-alsmail]

== Professional Summary
AI engineer and AI office manager developing local language-model, retrieval-augmented generation (RAG), and full-stack systems for healthcare. Experience in model evaluation, resource-efficient inference, and Arabic/English applications, with independent research and development in AI for astronomy.

== Professional Experience
#entry(
  "AI Engineer & AI Office Manager", "Apr 2026 - Present",
  subtitle: [Public-sector healthcare organization | Damascus, Syria],
)

- Lead technical work in the AI office, coordinating requirements and system integration with medical and VR teams.

- Developed a local LLM-backed VR clinical simulation platform using Python and FastAPI, including Arabic/English objective structured clinical examination (OSCE) training with staged cases, SQLite persistence, and structured assessment.

- Built a medical PDF-to-RAG pipeline with PyMuPDF, structured extraction, and rule-based chunking; evaluated retrieval quality on the indexed knowledge base.

- Created medical LLM evaluation workflows covering long-context behavior, Arabic patient personas, retrieval checks, and knowledge leakage. Optimized local inference using QLoRA, PyTorch/CUDA, and GGUF quantization.

- Contribute to an AI voice system for healthcare services, coordinating requirements and integration with local AI workflows.

- Extended OpenEMR with a patient-referrals module using PHP, Twig, access controls, CSRF protection, parameterized SQL, and a right-to-left interface.

== Technical Skills
*Languages:* Python, JavaScript/TypeScript, SQL, Bash, PHP. \
*AI & machine learning:* PyTorch, TensorFlow, Hugging Face Transformers, scikit-learn, XGBoost, RAG, Qdrant, QLoRA, LLM evaluation. \
*Web & data:* FastAPI, React, Next.js, REST APIs, SQLite, Pandas, NumPy. \
*Tools & deployment:* Linux, Git, Docker, CUDA, llama.cpp, LM Studio, GGUF quantization.

== Education
#entry(
  "Al-Sham Private University", "Sep 2021 - Sep 2025",
  subtitle: [Bachelor's Degree in Information Technology Engineering \
    Specialization: Artificial Intelligence | Damascus, Syria],
)
Completed the five-year curriculum in four years.

== Professional Affiliations
#entry("Member, Syrian Astronomical Society", "Nov 2026 - Present")

#pagebreak()

== Selected AI & Software Projects
#entry(
  "LUMOS | AI Developer & Researcher", "Oct 2024 - Present",
  subtitle: [Exoplanet biosignature classification | #link("https://chikobara.github.io/Lumos")[Project]],
)

- Developed a full-stack AI pipeline to classify exoplanet biosignatures from low-signal-to-noise synthetic spectra as a graduation project, completed in September 2025.

- Continue independent development toward a research study, reviewing model evaluation and the reliability of classification under weak-signal conditions.

#entry(
  "Safarti | Product Design & Prototyping", "Sep 2026 - Present",
  subtitle: [Intercity bus booking | Independent project],
)

- Designed and iterated an interactive Arabic prototype with passenger, ticket office, and admin views. Modeled shared seat inventory and simulated payments and partial cancellations.

- Verified QR ticket scanning and single-page A4 printing; the fourth prototype iteration passed 16 tests.

#entry(
  "Mojaz AI | Full-Stack AI Developer", "Mar 2026 - Present",
  subtitle: [Multilingual newsletter generation | #link("https://github.com/Chikobara/Mojaz-AI")[GitHub]],
)

- Built an Arabic/English AI newsletter application with text-to-speech integration, persistent history, and an interactive audio player with configurable voice moods.

#entry(
  "Memoir | Full-Stack AI Developer", "Jul 2024 - Sep 2024",
  subtitle: [Open-source note-taking application | #link("https://open-memoir.vercel.app")[Application]],
)

- Developed a cross-platform application using Next.js, React, TypeScript, and Electron, with a Convex backend for real-time data synchronization and a Gemini-powered chatbot.

- Reviewed pull requests, resolved bugs, and incorporated feedback from open-source users.

== Additional Engineering Projects

- *GPU Switcher:* Created a JavaScript GNOME Shell extension for switching GPU profiles on ASUS laptops through Supergfxctl; maintained the repository and addressed community issues. #link("https://github.com/Chikobara/GPU-Switcher-Supergfxctl")[GitHub]

- *Arch Linux / Hyprland:* Developed TypeScript and Bash configuration scripts to customize the desktop environment and automate personal workflows. #link("https://github.com/Chikobara/dotfiles")[GitHub]

- *Device Price Classification:* Built a Python ML pipeline covering exploratory data analysis, feature engineering, and classification of devices by price category. #link("https://github.com/Chikobara/Devices-Price-Classification-System")[GitHub]

== Awards & Recognition

- *First Place among Al-Sham Private University projects*, FMEE Exhibition 2025, for LUMOS; received appreciation certificates from the Syrian Research and Publication Society and FMEE.

- Presented LUMOS at Tech Expoland 2025; the project was featured by the Syrian Arab News Agency (SANA).

== Professional Development

- *Machine Learning with Python* - completed January 2025. #link("https://coursera.org/verify/O8V2EE8WCBV5")[Credential]

- *IBM AI Engineering Professional Certificate* - in progress.

== Languages
*Arabic:* Native. \
*English:* Upper-intermediate (CEFR B2); Duolingo English Test: 115/160. #link("https://certs.duolingo.com/2ljdx1lswa4g8p5k")[Score report]
