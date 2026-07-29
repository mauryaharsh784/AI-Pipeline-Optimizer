# 🚀 AI Pipeline Optimizer & Debug Dashboard

A production-quality dashboard that demonstrates three things side by side: how much waste hides in a naive AI agent pipeline, how straightforward optimizations remove it, and what it looks like to observe and debug that pipeline once it's running.

Dark, modern, and data-driven UI inspired by Vercel, Linear, and Stripe. Built with **React 19, Vite, TypeScript, Tailwind CSS, Express.js, and Node.js**.

---
## 🌐 Live Demo

🔗 **Production Website:** https://ai-pipeline-optimizer.vercel.app/

---

# 📸 Screenshots

## 🏠 Dashboard

![Dashboard](./screenshot/Dashboard%20(2).png)

---

## 🔄 Pipeline Comparison

![Pipeline Comparison](./screenshot/Pipeline%20Comparison.png)

---

## 📊 Pipeline Comparison (Quality & Performance)

![Pipeline Comparison 2](./screenshot/Pipeline%20Comparison2.png)

---

## 🐞 Debug Dashboard

![Debug Dashboard](./screenshot/Debug%20Dashboard.png)

---

## 📈 Analytics Dashboard

![Analytics](./screenshot/Analytics.png)

---

## 📊 Analytics (Performance Metrics)

![Analytics 2](./screenshot/Analytics2.png)

---

## 🚀 CI/CD Pipeline

![CI/CD](./screenshot/CICD.png)

# 📌 Features

### 🚀 Dashboard
- Compare Original vs Optimized AI Pipeline
- Live token usage comparison
- Cost estimation
- Latency metrics
- Input & Output token tracking

### 🔄 Pipeline Comparison
- Token reduction percentage
- Cost savings
- Latency improvement
- Quality comparison
- Radar chart visualization

### 🐞 Debug Dashboard
Simulate real production failures:

- Timeout
- Invalid JSON
- Wrong Retrieval
- API Failure
- Rate Limiting

Includes execution logs and recovery steps.

### 📊 Analytics
- Token usage trends
- Cost analysis
- Success rate
- Per-agent performance
- Daily request analytics
- Savings visualization

### ⚙️ Settings
Configure:

- AI Model
- Temperature
- Max Tokens
- Top-K Retrieval
- Summary Length
- Retry Logic
- Cache Settings

### 🚀 CI/CD
- GitHub Actions Pipeline
- Build Status
- Test Workflow
- Deployment Flow

---

# 🏗️ Project Architecture

```text
pipeline-optimizer/
│
├── src/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   ├── test/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
│
├── server/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   └── utils/
│
├── screenshot/
├── .github/workflows/
├── Dockerfile
├── docker-compose.yml
├── README.md
└── package.json
```

---

# 🎯 Token Optimization

The **Original Pipeline** sends:

- Complete conversation history
- All retrieved documents
- Repeated system prompts

Result:

- ❌ High token usage
- ❌ High latency
- ❌ High inference cost

---

The **Optimized Pipeline** applies:

## ✅ Optimization 1 — Conversation Summarization

Instead of sending the complete chat history, only a compressed summary is forwarded.

### Benefit

- Reduced input tokens
- Faster response
- Lower API cost

---

## ✅ Optimization 2 — Context Compression

Instead of every retrieved document, only the **Top-5 semantic chunks** are used.

### Benefit

- Less irrelevant context
- Faster inference
- Better retrieval quality

---

## Additional Optimizations

- Shared Cached System Prompt
- Duplicate Context Removal

---

### Example Comparison

| Metric | Original | Optimized |
|---------|----------|-----------|
| Input Tokens | 99,620 | 3,291 |
| Output Tokens | 2,440 | 2,283 |
| Latency | 11.3 sec | 4.2 sec |
| Estimated Cost | £0.3355 | £0.0441 |

---

# 🐞 Debugging Workflow

The project simulates real-world AI pipeline failures.

| Scenario | Recovery |
|----------|----------|
| Timeout | Retry with exponential backoff |
| Invalid JSON | Retry with strict structured prompt |
| Wrong Retrieval | Root cause analysis |
| API Failure | Secondary provider fallback |
| Rate Limit | Retry after delay |

Execution logs include:

- Timestamp
- Pipeline
- Agent
- Status
- Tokens
- Latency
- Retries
- Error Message

---

# ⚙️ CI/CD Pipeline

GitHub Actions automatically performs:

- Install Dependencies
- Lint Code
- Run Tests
- Build Application
- Docker Build
- Deploy to Staging

---

# 🔐 Secrets Management

Sensitive information is never committed.

Secrets are managed using:

- GitHub Secrets
- Environment Variables
- .env files

Examples:

- OPENAI_API_KEY
- DATABASE_URL
- DEPLOY_WEBHOOK

---

# 🔄 Rollback Strategy

If production deployment fails:

1. Stop the deployment
2. Roll back to the last stable version
3. Verify application health
4. Check logs
5. Fix the issue
6. Redeploy

---

# 💻 Installation

Clone the repository

```bash
git clone https://github.com/mauryaharsh784/AI-Pipeline-Optimizer.git
```

Install dependencies

```bash
npm install
```

Install backend dependencies

```bash
cd server
npm install
```

---

# ▶️ Run Project

Backend

```bash
cd server
npm run dev
```

Frontend

```bash
npm run dev
```

Open

```
http://localhost:5173
```

---

# 🧪 Run Tests

Frontend

```bash
npm test
```

Backend

```bash
cd server
npm test
```

---

# 🏗️ Production Build

Frontend

```bash
npm run build
```

Backend

```bash
cd server
npm run build
```

---

# 🚀 Future Improvements

- Integrate real LLM providers
- Database persistence
- User authentication
- Role-based access
- WebSocket live updates
- Performance monitoring
- End-to-End Testing
- Kubernetes deployment
- Multi-Agent Orchestration

---

# 🛠️ Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Recharts

### Backend

- Node.js
- Express.js
- TypeScript

### DevOps

- Docker
- GitHub Actions
- Render

---

# 👨‍💻 Author

## Harsh Vardhan Maurya

**B.Tech Computer Science Engineering**

Full Stack Developer | AI Enthusiast | AI Engineering

### Connect with Me

- GitHub: https://github.com/mauryaharsh784/
- LinkedIn: https://www.linkedin.com/in/harsh-vardhan-maurya/
- Email: mauryaharsh784@gmail.com

---

⭐ If you found this project useful, consider giving it a **Star** on GitHub.
