# DevOps Calculator – End-to-End DevOps Project

An end-to-end DevOps project that demonstrates the development, testing, containerization, CI/CD automation, Kubernetes deployment, Infrastructure as Code (IaC), configuration management, and application monitoring of a Node.js Calculator application.

## Project Overview

This project implements a simple Calculator application and integrates modern DevOps tools and practices to automate its build, testing, deployment, infrastructure management, and monitoring processes.

The main objective is to demonstrate how a software application can be developed and delivered through an automated DevOps workflow.

## Architecture

```text
             Developer
                 |
                 v
             GitHub
                 |
          +------+------+
          |             |
          v             v
     GitHub Actions   Jenkins
       (CI Tests)   (CI/CD Pipeline)
                         |
                  Install Dependencies
                         |
                    Run Tests
                         |
                   Build Docker Image
                         |
                         v
                     Docker Hub
                         |
                         v
                    Kubernetes
                         |
              +----------+----------+
              |                     |
          Deployment             Service
          (2 Replicas)              |
              |                     |
              +----------+----------+
                         |
                   Calculator App
                         |
                  Prometheus
                         |
                      Grafana
                  (Dashboards & Alerts)

       Terraform - Infrastructure as Code
       Ansible   - Deployment Verification
```

## Technologies Used

| Category | Technologies |
|---|---|
| Application | Node.js, Express.js |
| Testing | Jest, Supertest |
| Version Control | Git, GitHub |
| CI/CD | Jenkins, GitHub Actions |
| Containerization | Docker, Docker Compose |
| Container Registry | Docker Hub |
| Orchestration | Kubernetes |
| Infrastructure as Code | Terraform |
| Configuration Management | Ansible |
| Monitoring | Prometheus |
| Visualization & Alerting | Grafana |

## Application Features

- Basic arithmetic operations: Addition, Subtraction, Multiplication, and Division.
- REST API using Express.js.
- Health check endpoint.
- Prometheus metrics endpoint.
- Input validation and error handling.
- Automated unit and API testing.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Application health status |
| GET | `/metrics` | Prometheus metrics |
| POST | `/calculate` | Perform calculator operations |

## CI/CD Pipeline

### Jenkins

The Jenkins pipeline automates the following stages:

1. Checkout source code from GitHub.
2. Install dependencies using npm.
3. Execute automated tests.
4. Build the Docker image.
5. Push the Docker image to Docker Hub.

### GitHub Actions

GitHub Actions provides automated testing when code is pushed or pull requests are created for configured branches.

## Containerization

The application is containerized using Docker.

Docker Compose manages the following services:

- Calculator application
- Prometheus
- Grafana

## Kubernetes Deployment

The application is deployed to a Kubernetes cluster with:

- 2 application replicas.
- Kubernetes Deployment.
- NodePort Service.
- NGINX Ingress.

Application access:

- Application: http://localhost
- Health Check: http://localhost/health

## Infrastructure as Code – Terraform

Terraform manages the Kubernetes infrastructure resources.

Implemented resources:

- Kubernetes Deployment.
- Kubernetes Service.

Terraform is used to manage the desired application image and replica configuration.

## Configuration Management – Ansible

Ansible automates deployment verification tasks.

The playbook checks:

- Kubernetes deployment rollout status.
- Application replica count.
- Application health endpoint.

## Monitoring and Alerting

### Prometheus

Prometheus collects application metrics through the `/metrics` endpoint.

Monitoring includes:

- HTTP request metrics.
- Application performance metrics.
- HTTP response status metrics.

### Grafana

Grafana provides monitoring dashboards and alert rules.

Implemented monitoring features:

- HTTP Requests by Route dashboard.
- DevOps Calculator Monitoring dashboard.
- HTTP 5xx error alert rule.

## Running the Project Locally

### Prerequisites

- Node.js
- npm
- Docker Desktop
- Git

### Clone Repository

```bash
git clone https://github.com/Ishan123888/devops-calculator.git
cd devops-calculator
```

### Install Dependencies

```bash
npm install
```

### Run Tests

```bash
npm test
```

### Run Application

```bash
npm start
```

Application runs at:

```text
http://localhost:3000
```

### Run with Docker Compose

```bash
docker compose up -d --build
```

Services:

| Service | URL |
|---|---|
| Calculator | http://localhost:3000 |
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3001 |

Stop services:

```bash
docker compose down
```

## Project Objectives

- Understand practical DevOps workflows.
- Automate application testing and delivery.
- Build and manage Docker containers.
- Deploy applications using Kubernetes.
- Manage infrastructure using Terraform.
- Automate verification using Ansible.
- Monitor applications using Prometheus and Grafana.

## Author

**Ishan Ekanayaka**

GitHub: https://github.com/Ishan123888

---

*This project was developed for hands-on learning and practical implementation of DevOps tools and practices.*