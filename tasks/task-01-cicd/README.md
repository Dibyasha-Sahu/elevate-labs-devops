# Task 1: CI/CD Pipeline Using GitHub Actions and Docker

## Objective

Build a simple Node.js application and implement a CI/CD pipeline using GitHub Actions and Docker.

The pipeline automatically runs tests, builds a Docker image, and pushes the image to Docker Hub whenever changes are pushed to the GitHub repository.

## Tools & Technologies

- **Node.js** – Application development
- **JavaScript** – Application programming
- **Docker** – Application containerization
- **GitHub Actions** – CI/CD automation
- **Docker Hub** – Docker image registry
- **Git & GitHub** – Version control and source code management

## Project Structure

```text
task-01-cicd/
│
├── src/
│   └── ...
├── test/
│   └── ...
├── .github/
│   └── workflows/
│       └── ...
├── Dockerfile
├── .dockerignore
├── package.json
├── package-lock.json
└── README.md
```

## Application Features

The Node.js application provides:

- Homepage endpoint
- Health check endpoint
- Welcome message endpoint
- Invalid route handling with HTTP 404

**Application Port:** `3001`

## CI/CD Pipeline Workflow

The GitHub Actions workflow automates the following steps:

1. **Checkout:** Retrieves the latest source code from GitHub.
2. **Setup Node.js:** Configures the Node.js environment.
3. **Install Dependencies:** Installs project dependencies.
4. **Run Tests:** Executes automated application tests.
5. **Docker Build:** Builds the Docker image.
6. **Docker Hub Login:** Authenticates with Docker Hub using GitHub Secrets.
7. **Push Image:** Publishes the Docker image to Docker Hub.

## Docker Configuration

The application is packaged into a Docker image using a Dockerfile.

**Base Image:** `node:22-alpine`

**Application Port:** `3001`

Docker allows the application to run consistently across different environments.

## Automated Testing

The project uses Node.js built-in test runner.

Run the tests locally:

```bash
npm test
```

The pipeline successfully executed all four automated tests:

| Test | Result |
|---|---|
| Homepage response | Passed |
| Health endpoint | Passed |
| Welcome message endpoint | Passed |
| Invalid route returns 404 | Passed |

**Total Tests:** 4

**Passed:** 4

**Failed:** 0

## Running the Application Locally

Install dependencies:

```bash
npm ci
```

Start the application:

```bash
npm start
```

Open:

```text
http://localhost:3001
```

## Running with Docker

Build the Docker image:

```bash
docker build -t elevate-labs-task1:latest .
```

Run the container:

```bash
docker run -d --name task1-app -p 3001:3001 elevate-labs-task1:latest
```

Verify running containers:

```bash
docker ps
```

## GitHub Actions Configuration

The CI/CD workflow is configured inside:

```text
.github/workflows/
```

Docker Hub authentication is handled securely using GitHub Actions Secrets rather than hardcoding credentials in the workflow.

## Execution Results

- GitHub Actions workflow executed successfully.
- Automated tests passed (4/4).
- Docker image built successfully.
- Docker image pushed to Docker Hub.

