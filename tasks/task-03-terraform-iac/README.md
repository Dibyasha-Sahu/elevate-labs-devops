# Task 03: Infrastructure as Code (IaC) with Terraform

## Overview

This task demonstrates Infrastructure as Code (IaC) using **Terraform** and **Docker**. The objective was to provision a local Docker container using Terraform, verify that the application was running, inspect Terraform state, and destroy the infrastructure.

## Objective

Provision and manage a local Docker container using Terraform.

## Tools & Technologies

- Terraform
- Docker Desktop
- Docker Provider (`kreuzwerker/docker`)
- Nginx (`nginx:alpine`)
- Windows CMD

## Project Structure

```text
task-03-terraform-iac/
│
├── main.tf
├── .terraform.lock.hcl
├── README.md
│
└── docs/
    └── screenshots/
        ├── 04-docker-container-running.png
        ├── 05-nginx-browser.png
        ├── 06-terraform-state.png
        └── 07-terraform-destroy.png
```

## Terraform Configuration

The `main.tf` file defines the Docker provider and two resources:

1. **Docker Image:** Pulls the `nginx:alpine` image.
2. **Docker Container:** Creates a container named `terraform-nginx-demo`.

The container maps internal port `80` to external port `8085`.

```hcl
terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {
  host = "npipe:////./pipe/docker_engine"
}

resource "docker_image" "node_app" {
  name         = "nginx:alpine"
  keep_locally = true
}

resource "docker_container" "terraform_container" {
  name  = "terraform-nginx-demo"
  image = docker_image.node_app.image_id

  ports {
    internal = 80
    external = 8085
  }
}
```

## Implementation Steps

### 1. Initialize Terraform

```bash
terraform init
```

Initialized Terraform and downloaded the required Docker provider.

### 2. Validate Configuration

```bash
terraform validate
```

Verified that the Terraform configuration was valid.

### 3. Preview Infrastructure Changes

```bash
terraform plan
```

Terraform displayed the following execution plan:

```text
Plan: 2 to add, 0 to change, 0 to destroy.
```

### 4. Provision Infrastructure

```bash
terraform apply
```

Confirmed the operation by entering `yes`.

Result:

```text
Apply complete! Resources: 2 added, 0 changed, 0 destroyed.
```

### 5. Verify Docker Container

```bash
docker ps
```

The container was successfully created and started.

| Property | Value |
|---|---|
| Container Name | terraform-nginx-demo |
| Docker Image | nginx:alpine |
| Internal Port | 80 |
| External Port | 8085 |
| Status | Up |

### 6. Test Nginx Application

Opened the following URL in a browser:

```text
http://localhost:8085
```

The Nginx Welcome page loaded successfully, confirming that the container was accessible.

### 7. Inspect Terraform State

```bash
terraform state list
```

The following resources were displayed:

```text
docker_container.terraform_container
docker_image.node_app
```

### 8. Destroy Infrastructure

```bash
terraform destroy
```

Confirmed the operation by entering `yes`.

Result:

```text
Destroy complete! Resources: 2 destroyed.
```

## Screenshots

The `docs/screenshots/` directory contains evidence of:

- Docker container running successfully.
- Nginx Welcome page in the browser.
- Terraform state showing managed resources.
- Successful Terraform destroy operation.

## Key Learnings

- Understanding Infrastructure as Code (IaC).
- Configuring and using Terraform providers.
- Defining Docker images and containers as Terraform resources.
- Using `terraform init`, `validate`, `plan`, `apply`, and `destroy`.
- Understanding Terraform state and resource management.
- Provisioning and managing local infrastructure without requiring a cloud account.

## Final Outcome

Successfully provisioned an Nginx Docker container using Terraform, verified its availability through a browser, inspected the Terraform state, and destroyed the infrastructure.

**Task Status: Completed**