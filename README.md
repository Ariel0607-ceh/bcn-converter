<div align="center">

# BCN Converter
### **Bohairic Coptic Numerals Engine & Educational Codex**
*Preserving Bohairic Coptic mathematics and grammar for future generations.*

[**🌐 Live Demo**](https://bcn-converter.vercel.app/)

![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat-square&logo=tailwindcss)
![KaTeX](https://img.shields.io/badge/KaTeX-MathRendering-green?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-Fast-646CFF?style=flat-square&logo=vite)

</div>

---

> 📜 *Preserving structural elegance, one number at a time.*  
> ✨ *BCN Converter digitizes Bohairic Coptic numerals, bridging ancient numerical grammar with modern web tech so future generations can easily study and retain this heritage.*

---

## 🎯 Objectives of Building BCN Converter

* **Heritage & Linguistic Preservation:** Prevent the Bohairic Coptic numerical system from fading into obscurity by creating a comprehensive digital engine for its numbers, grammar, and spoken forms.
* **Empowering Future Generations:** Provide an accessible, modern, and interactive educational tool that makes learning Bohairic Coptic numbers intuitive for students, researchers, and community members.
* **Grammatical Rigor:** Accurately represent complex Bohairic numeral mechanics, including Masculine vs. Feminine distinctions, Cardinal vs. Ordinal forms, and higher-ten neutralizations.
* **Digital Typographic Innovation:** Overcome web font and browser rendering constraints by building a custom multi-tier overline bar system (`.coptic-ol1`, `.coptic-ol2`, `.coptic-ol3`) using CSS and KaTeX to render numbers up to 900,000,000 correctly.

---

## 💡 What is BCN Converter?

**BCN Converter** (**B**ohairic **C**optic **N**umerals Converter) is a specialized web application and interactive reference codex. Enter any standard Arabic numeral to calculate its traditional Bohairic Coptic symbolic representation (with accurate overline notation) along with full written Bohairic names in both masculine and feminine forms.

⚡ **Instant Bohairic Numeral Engine** · 📖 **Interactive Codex & Scroll** · 🎨 **Obsidian & Gold UI**

---

## 🚀 Key Features

* 🔢 **Bohairic Numeral Engine:** Convert numbers from **1 to 900,000,000** into symbolic representations and written Bohairic Coptic names.
* 🚻 **Gender Form Filters:** Seamlessly filter output forms by **Masculine**, **Feminine**, or view **All** side-by-side.
* 📊 **Multi-Format Output Display:**
  * **Symbolic Cardinal:** Traditional Bohairic letter-symbols with overlines (e.g., `̅μ̅ε`).
  * **Symbolic Ordinal:** Ordinal-prefixed symbols (e.g., `μα̅ϩ ̅μ̅ε`).
  * **Cardinal & Ordinal Names:** Written/spoken Bohairic Coptic names (e.g., `оуαι`, `μнт`, `ⲥⲛⲁⲩ`).
* 📜 **The Codex (Grammatical Rules):** Interactive guides detailing Bohairic unit genders, tens, and structural rules.
* 🗺️ **The Scroll (Complete Reference):** Searchable reference tables covering 1–100 and major milestone scales up to 900,000,000.
* ✏️ **Multi-Tier Overline Rendering:** Precise engine to handle single, double, and triple bar indicators required for high-value Coptic numerals.

---

## 🗺️ Interface Breakdown

1. **Converter Section:** Input field with live calculations and filters for Gender Form (*All / Masculine / Feminine*) and Output Format (*Symbolic Cardinal, Symbolic Ordinal, Cardinal Names, Ordinal Names*).
2. **The Codex (Grammatical Rules):** Breakdown of foundational Bohairic rules, including gender distinctions (units 1–9 and tens 10–20) and higher-ten neutralization (30+).
3. **The Scroll (Complete Reference):** Full lookup database toggling between *1–100* and key *Milestones*.

---

## 🛠️ Run It Locally

```bash
# 1. Clone the repository
git clone [https://github.com/your-username/bcn-converter.git](https://github.com/your-username/bcn-converter.git)

# 2. Navigate into the project directory
cd bcn-converter

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

---

## 🏗️ Tech Stack

* **React 18 + TypeScript** — Modular architecture and strict type safety.
* **Tailwind CSS** — Obsidian-black dark mode with gold accents and glassmorphism panels.
* **KaTeX** — Math and multi-tier overline bar rendering for ancient numerals.
* **Vite** — Fast modern build tooling.

---

## 🤖 AI-Assisted Development & Research

BCN Converter was developed with the assistance of AI tools such as **Claude and Kimi**, which I used as research and development partners throughout the project.

The purpose was not simply to have AI generate an application, but to **explore how AI-assisted development could help me investigate, understand and implement a specialized linguistic and computational problem**.

I used AI tools to:

* **Explore Bohairic Coptic numeral structures and grammatical patterns** and help organize the information into a usable computational model.
* **Investigate implementation approaches** for representing masculine and feminine forms, cardinal and ordinal constructions and higher-number structures.
* **Experiment with algorithms and data structures** for converting Arabic numerals into their corresponding Bohairic Coptic representations.
* **Explore web typography and rendering challenges**, particularly the implementation of multi-tier overlines required for large Coptic numerals.
* **Debug and refine the implementation** by testing different approaches and investigating unexpected results.
* **Prototype interface and educational features** while evaluating how the underlying linguistic information could be presented interactively.

The final implementation was reviewed, adapted and structured according to my own understanding of the problem and the requirements of the project.

This project allowed me to explore the intersection of **linguistics, computational logic, web development and AI-assisted programming**, while using AI as a tool for investigation and learning rather than simply as a code generator.

---
