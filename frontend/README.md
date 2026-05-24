# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# 🚀 Smart Apply AI

Smart Apply AI is an automated job application system built using Python that streamlines the process of applying for jobs by automatically sending personalized emails with resume attachments to recruiters and companies.

The project helps job seekers save time by automating repetitive job application tasks while maintaining professional communication.

---

# ✨ Features

## 📧 Automated Email Sending
- Sends job application emails automatically
- Supports personalized recruiter messages
- SMTP email integration

## 📄 Resume Attachment System
- Automatically attaches resume PDFs
- Dynamic resume selection support
- Multi-file attachment handling

## 🤖 Smart Job Application Automation
- Reduces manual job application effort
- Automates repetitive workflows
- Supports bulk applications

## 🔐 Secure Authentication
- Gmail SMTP authentication
- App password integration
- Secure email handling

## 🖥️ User-Friendly Workflow
- Easy Python-based setup
- Simple configuration
- Beginner-friendly structure

---

# 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| Python | Core Programming |
| SMTP | Email Automation |
| Flask (Optional) | Backend API |
| SQLite | Local Storage |
| EmailMessage | Email Handling |
| PDF Handling | Resume Attachment |

---

# 📂 Project Structure

```bash
SmartApplyAI/
│
├── resumes/
│   └── resume.pdf
│
├── templates/
│   └── email_template.txt
│
├── main.py
├── config.py
├── requirements.txt
└── README.md