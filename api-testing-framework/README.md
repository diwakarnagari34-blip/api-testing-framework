# 🔌 API Testing Framework (TypeScript)

A comprehensive API test automation framework built with **TypeScript** and **Playwright's API testing** capabilities. Covers REST API testing, schema validation, authentication flows, and data-driven testing.

## 🏗️ Architecture

```
src/
├── tests/              # API test spec files
├── schemas/            # JSON schemas for response validation
├── utils/              # API client, helpers, and utilities
├── config/             # Environment and endpoint configs
├── fixtures/           # Custom fixtures for auth and test data
.github/workflows/      # CI/CD pipeline
```

## ✨ Features

- **REST API Testing** — GET, POST, PUT, PATCH, DELETE with full assertion support
- **Schema Validation** — JSON schema validation for API responses using Ajv
- **Authentication** — JWT token management, OAuth2 flows, API key auth
- **Data-Driven Testing** — Parameterized tests with dynamic test data
- **Request Chaining** — Multi-step API flows (create → read → update → delete)
- **Environment Config** — Multiple environment support (dev, staging, prod)
- **CI/CD Pipeline** — GitHub Actions workflow
- **Detailed Reporting** — HTML reports with request/response details

## 🚀 Getting Started

### Installation
```bash
git clone https://github.com/<your-username>/api-testing-framework.git
cd api-testing-framework
npm install
```

### Run Tests
```bash
# Run all API tests
npx playwright test

# Run specific test file
npx playwright test src/tests/users.api.spec.ts

# Run with verbose output
npx playwright test --reporter=list
```

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| Playwright API | HTTP client and assertions |
| TypeScript | Type-safe test code |
| Ajv | JSON schema validation |
| GitHub Actions | CI/CD pipeline |

## 📄 License

MIT
