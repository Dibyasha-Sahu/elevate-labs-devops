# Elevate Labs – DevOps Internship

A collection of hands-on DevOps internship assignments, practical implementations, automation workflows, and technical documentation.

## About This Repository

This repository showcases my learning and practical experience throughout the **Elevate Labs DevOps Internship**.

Each assignment is organized into a separate directory containing its implementation, configuration files, documentation, and screenshots.

The projects focus on developing practical skills in CI/CD automation, containerization, Jenkins, GitHub Actions, Terraform, Git workflows, and static website deployment.

## Internship Tasks

| Task | Project | Technologies | Status |
|---|---|---|---|
| Task 01 | Automate Code Deployment Using CI/CD Pipeline | GitHub Actions, Node.js, Docker | Completed |
| Task 02 | Create a Simple Jenkins Pipeline for CI/CD | Jenkins, Docker, Node.js | Completed |
| Task 03 | Infrastructure as Code (IaC) with Terraform | Terraform, Docker, Nginx | Completed |
| Task 04 | Build a Version-Controlled DevOps Project with Git | Git, GitHub, Markdown | Completed |
| Task 05 | Host a Static Website with GitHub Pages | HTML, CSS, GitHub Pages | Completed |

### Task 01 – GitHub Actions CI/CD Pipeline

Implemented an automated CI/CD workflow for a Node.js application using GitHub Actions and Docker.

**Key implementations:**
- Automated dependency installation and testing.
- Docker image creation.
- Docker Hub authentication and image publishing.
- Automated CI/CD workflow execution.

[View Task 01 Documentation](tasks/task-01-cicd/README.md)

### Task 02 – Jenkins CI/CD Pipeline

Created a Jenkins declarative pipeline to automate the build, test, and deployment of a Node.js application using Docker.

**Key implementations:**
- Jenkins setup using Docker.
- GitHub repository integration.
- Automated source code checkout.
- Dependency installation and automated testing.
- Docker image building and container deployment.
- Poll SCM configuration for checking repository changes.

[View Task 02 Documentation](tasks/task-02-jenkins-cicd/README.md)

### Task 03 – Infrastructure as Code (IaC) with Terraform

Provisioned and managed local Docker infrastructure using Terraform and the Docker provider.

**Key implementations:**
- Configured the Terraform Docker provider.
- Created an Nginx Docker image resource.
- Provisioned a Docker container named `terraform-nginx-demo`.
- Configured port mapping from container port `80` to local port `8085`.
- Verified the running container using Docker.
- Tested the Nginx Welcome page through a web browser.
- Inspected managed resources using Terraform state.
- Destroyed the infrastructure using `terraform destroy`.

**Terraform commands used:**

```bash
terraform init
terraform validate
terraform plan
terraform apply
terraform state list
terraform destroy
```

[View Task 03 Documentation](tasks/task-03-terraform-iac/README.md)

### Task 04 – Version-Controlled DevOps Project with Git

Managed the DevOps internship repository using Git and GitHub version control practices.

**Key implementations:**
- Created and managed `main`, `dev`, and feature branches.
- Created a dedicated feature branch for Task 04.
- Tracked project changes using meaningful Git commits.
- Pushed branches to GitHub.
- Created and merged a Pull Request into the `main` branch.
- Used `.gitignore` to exclude unnecessary files.
- Created and pushed an annotated Git version tag.

**Git version tag:** `task-04-v1.0.0`

**Tools:** Git, GitHub, Markdown.

[View Task 04 Documentation](tasks/task-04-git-workflow/README.md)

### Task 05 – Host a Static Website with GitHub Pages

Created a responsive personal DevOps portfolio website using HTML and CSS and tested it locally using VS Code Live Server.

**Key implementations:**
- Created a static website using HTML5 and CSS3.
- Designed a responsive dark-themed DevOps portfolio.
- Added About Me, Technical Skills, Projects, and Certifications sections.
- Added a GitHub profile link.
- Tested the website locally using Live Server.
- Prepared the website for deployment using GitHub Pages.

**Tools:** HTML, CSS, Git, GitHub, GitHub Pages, Visual Studio Code.

[View Task 05 Documentation](tasks/task-05-github-pages/README.md)

**Live Website:** Will be added after successful GitHub Pages deployment.

## Technologies & Tools

**CI/CD & Automation**
- Jenkins
- GitHub Actions
- CI/CD Pipelines
- Jenkinsfile

**Containerization**
- Docker
- Docker Hub
- Docker-in-Docker

**Infrastructure as Code**
- Terraform
- Terraform Docker Provider

**Programming & Runtime**
- Node.js
- JavaScript
- HTML5
- CSS3

**Web Hosting**
- GitHub Pages
- Nginx

**Version Control**
- Git
- GitHub
- Branching and Pull Requests
- Git Tags
- Markdown

## Repository Structure

```text
elevate-labs-devops/
│
├── .github/
│   └── workflows/
│
├── tasks/
│   │
│   ├── task-01-cicd/
│   │   ├── src/
│   │   ├── test/
│   │   ├── .github/
│   │   │   └── workflows/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── package-lock.json
│   │   └── README.md
│   │
│   ├── task-02-jenkins-cicd/
│   │   ├── jenkins/
│   │   │   └── Dockerfile
│   │   ├── Jenkinsfile
│   │   ├── docs/
│   │   │   └── screenshots/
│   │   └── README.md
│   │
│   ├── task-03-terraform-iac/
│   │   ├── main.tf
│   │   ├── .terraform.lock.hcl
│   │   ├── .gitignore
│   │   ├── README.md
│   │   └── docs/
│   │       └── screenshots/
│   │
│   ├── task-04-git-workflow/
│   │   ├── README.md
│   │   └── docs/
│   │
│   └── task-05-github-pages/
│       ├── index.html
│       └── README.md
│
├── .gitignore
└── README.md
```

## Learning Outcomes

Through these assignments, I gained practical experience in:

- Understanding CI/CD concepts and workflows.
- Automating application builds and testing.
- Creating and managing Docker images and containers.
- Configuring Jenkins pipelines.
- Integrating GitHub repositories with CI/CD tools.
- Automating application deployment.
- Understanding Infrastructure as Code (IaC).
- Provisioning and managing infrastructure using Terraform.
- Inspecting Terraform state and managing resource lifecycles.
- Creating and managing Git branches.
- Working with GitHub Pull Requests and merges.
- Creating Git tags and maintaining version history.
- Building responsive static websites using HTML and CSS.
- Deploying static websites using GitHub Pages.
- Documenting DevOps implementations using Markdown.

## Author

**Dibyasha Sahu**

DevOps Internship Portfolio – Elevate Labs

GitHub: [Dibyasha-Sahu](https://github.com/Dibyasha-Sahu)
