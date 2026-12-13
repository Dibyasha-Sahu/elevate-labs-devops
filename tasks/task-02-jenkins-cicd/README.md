# Task 2: Jenkins CI/CD Pipeline

## Objective

Set up a Jenkins CI/CD pipeline to automate the process of building, testing, and deploying a Node.js application using Docker.

## Tools & Technologies

- **Jenkins** – CI/CD automation server
- **Docker** – Containerization and deployment
- **Docker-in-Docker (DinD)** – Docker environment for Jenkins
- **Node.js 22** – Application runtime
- **Git & GitHub** – Source code management
- **Jenkinsfile** – Pipeline configuration

## Project Structure

```text
task-02-jenkins-cicd/
│
├── Jenkinsfile
├── jenkins/
│   └── Dockerfile
├── src/
├── test/
└── docs/
    └── screenshots/
        ├── 01-jenkins-successful-build.png
        ├── 02-jenkins-pipeline-stages.png
        ├── 03-jenkins-console-test-results.png
        ├── 04-docker-container-running.png
        └── 05-application-running.png
```

The pipeline reuses the Node.js application from Task 1:

`tasks/task-01-cicd/`

## Jenkins Pipeline Stages

The Jenkinsfile implements the following stages:

1. **Checkout:** Retrieves the latest source code from GitHub.
2. **Build:** Installs Node.js dependencies using `npm ci`.
3. **Test:** Executes automated tests using `npm test`.
4. **Docker Build:** Builds the Docker image `elevate-labs-task2:latest`.
5. **Deploy:** Removes the previous application container and deploys the new container.

## Jenkins Configuration

- Created a Jenkins Pipeline job named `elevate-labs-task-02`.
- Connected Jenkins to the GitHub repository.
- Configured the `main` branch.
- Used Pipeline Script from SCM.
- Configured Poll SCM to check for changes approximately every two minutes.
- Configured Node.js 22 as a Jenkins tool.
- Configured Docker-in-Docker for Docker operations.

## Execution Results

The Jenkins pipeline completed successfully.

| Stage | Result |
|---|---|
| Checkout | Passed |
| Build | Passed |
| Test | Passed |
| Docker Build | Passed |
| Deploy | Passed |

**Automated test results:**
- Total tests: 4
- Passed: 4
- Failed: 0

**Docker image:** `elevate-labs-task2:latest`

**Container name:** `elevate-task2-app`

**Application port:** `3001`

## Application Verification

The deployed application was verified successfully at:

`http://localhost:3001`

Expected response:

```json
{
  "success": true,
  "message": "Welcome to Elevate Labs DevOps CI/CD Demo!",
  "application": "Node.js Demo App",
  "version": "1.0.0"
}
```

## Screenshots

### 1. Jenkins Successful Build

![Jenkins Successful Build](docs/screenshots/01-jenkins-successful-build.png)

### 2. Jenkins Pipeline Stages

![Jenkins Pipeline Stages](docs/screenshots/02-jenkins-pipeline-stages.png)

### 3. Jenkins Console Test Results

![Jenkins Test Results](docs/screenshots/03-jenkins-console-test-results.png)

### 4. Docker Container Running

![Docker Container](docs/screenshots/04-docker-container-running.png)

### 5. Application Running

![Application Running](docs/screenshots/05-application-running.png)

