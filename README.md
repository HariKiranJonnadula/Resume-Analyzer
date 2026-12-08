# Resume Analyzer

Resume Analyzer is a full-stack AI-powered web application that evaluates resumes against a target job role, calculates overall and ATS optimization scores, highlights strengths and areas for improvement, and recommends relevant job openings.

---

## Features

- **AI Resume Evaluation (Google Gemini):** Extracts text from PDF, DOC, and DOCX files using Apache Tika and analyzes resume quality and role alignment with Google Gemini AI.
- **ATS & Overall Scoring:** Generates an overall score and a dedicated ATS optimization score along with categorized Strengths, Improvements, and Enhancement Tips.
- **Suggested Jobs (Adzuna API):** Fetches relevant job listings based on the target role analyzed in the latest report.
- **Secure Authentication:** Supports email/password signup and login with HTTP-only JWT cookies, plus **Google OAuth2** sign-in.
- **Email Verification & Password Reset:** Uses 6-digit OTP verification and password recovery emails powered by **Brevo** and Thymeleaf templates.
- **Previous Report & Account Management:** Saves each user's latest analysis report in MySQL and provides account deletion.

---

## Tech Stack

- **Frontend:** React 19, Vite, React Router, CSS Modules, React Toastify
- **Backend:** Java 21, Spring Boot 3.5.5, Spring Security (JWT + OAuth2 Client), Spring Data JPA, Thymeleaf, Apache Tika
- **Database:** MySQL
- **External Services:** Google Gemini (`com.google.genai`), Brevo Transactional Email API, Adzuna Jobs API
- **Containerization:** Docker (multi-stage Maven + Eclipse Temurin 21 build)

---

## Project Structure

```text
Resume-Analyser/
├── frontend src/                  # React + Vite frontend source
│   ├── src/
│   │   ├── home/                  # Landing page & profile menu
│   │   ├── login/                 # Login, signup, Google OAuth & OTP verification
│   │   ├── resetpassword/         # Forgot password OTP flow
│   │   ├── upload/                # Drag-and-drop resume upload & role input
│   │   └── analyse/               # Score gauges, feedback & suggested jobs
│   └── vite.config.js
├── src/main/
│   ├── java/com/ai/Resume/analyser/
│   │   ├── configuration/         # Spring Security, CORS & UserDetails config
│   │   ├── controller/            # REST endpoints & SPA forward controller
│   │   ├── jwt/                   # JWT generation & request filter
│   │   ├── mail/                  # Brevo transactional email service (mailService.java)
│   │   ├── model/                 # JPA entities & DTOs
│   │   ├── repository/            # Spring Data JPA repositories
│   │   └── service/               # Core AI analysis, auth & OAuth handlers (appService.java)
│   └── resources/
│       ├── application.properties # Environment-driven Spring Boot configuration
│       ├── static/                # Compiled React production bundle served by Spring Boot
│       └── templates/             # Thymeleaf email OTP templates (verify-otp.html, reset-otp.html)
├── Dockerfile
├── render.yaml
└── pom.xml
```

---

## How to Run the Project Locally

### 1. Clone the Repository
```bash
git clone https://github.com/HariKiranJonnadula/Resume-Analyzer.git
cd Resume-Analyzer
```

### 2. Configure Environment Variables
`src/main/resources/application.properties` reads credentials from environment variables. Set the following variables in your shell, `.env`/IDE run configuration, or deployment dashboard:

| Variable | Description |
| :--- | :--- |
| `url` | MySQL JDBC URL (e.g., `jdbc:mysql://localhost:3306/resume_analyser`) |
| `uname` | MySQL database username |
| `upass` | MySQL database password |
| `genkey` | Google Gemini API key (`genKey`) |
| `mailkey` | Brevo transactional email API key (`apiKey`) |
| `gcpid` | Google Cloud OAuth2 Client ID |
| `gcpsecret` | Google Cloud OAuth2 Client Secret |
| `adzunaid` | Adzuna Application ID (`application-id`) |
| `adzunakey` | Adzuna Application API Key (`application-api-key`) |
| `jwtkey` | Base64/secret key used to sign JWT tokens (`jwt-key`) |
| `PORT` | *(Optional)* Server port (defaults to `8080`) |

### 3. Run the Backend
Run `ResumeAnalyserApplication.java` from your IDE (IntelliJ IDEA / Eclipse / VS Code) or use the Maven wrapper:

```bash
./mvnw spring-boot:run
```
*(On Windows PowerShell/CMD, use `mvnw.cmd spring-boot:run`.)*

### 4. Open in Browser
```text
http://localhost:8080/
```

---

## Modifying the Frontend UI

The Spring Boot backend serves the compiled React files from `src/main/resources/static/`. Do **not** edit files inside `static/` directly.

### 1. Run Frontend in Development Mode
```bash
cd "frontend src"
npm install
npm run dev
```
This starts the Vite dev server (default `http://localhost:5173`, already allowed in CORS configuration).

### 2. Build & Sync Frontend for Backend Deployment
```bash
cd "frontend src"
npm run build
```
Then replace the old files in `src/main/resources/static/` (`index.html` and `assets/*`) with the newly generated contents of `frontend src/dist/`.

---

## Docker Build

You can also package and run the application using the included `Dockerfile`:

```bash
docker build -t resume-analyzer .
docker run -p 8080:8080 \
  -e url=... -e uname=... -e upass=... \
  -e genkey=... -e mailkey=... \
  -e gcpid=... -e gcpsecret=... \
  -e adzunaid=... -e adzunakey=... \
  -e jwtkey=... \
  resume-analyzer
```

---

## Implementation Notes

- **AI Model:** Configured in `src/main/java/com/ai/Resume/analyser/service/appService.java` using the `com.google.genai` SDK. Update the model name or prompt there if needed.
- **Email Provider:** Configured in `src/main/java/com/ai/Resume/analyser/mail/mailService.java` using the Brevo API and Thymeleaf templates under `src/main/resources/templates/`.

---

## Disclaimer

- This project is developed for learning and demonstration purposes.
- AI-generated resume scores and suggestions may vary and should not be treated as formal career advice.
