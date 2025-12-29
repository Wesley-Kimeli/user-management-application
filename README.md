# Technical Assessment (Mid–Senior)

## Objective
Build a simple user management application.

## Backend (choose ONE)
- Java (Spring Boot) OR
- Node.js (Express / Next.js API)

### Requirements
- Create API to add and list users
- Use MySQL or PostgreSQL (or in-memory)
- Basic validation and error handling

## Frontend
- Use Next.js
- Display users from API
- Simple form to add user

## Database
- Provide SQL schema for users table

## CI/CD
- In this README, explain how you would set up CI/CD using Git and Azure DevOps
## CI/CD (Git + Azure DevOps)

This project can be automated with Azure DevOps pipelines to build, test, and deploy the `backend` and `frontend` whenever changes land on `main` and to validate PRs.

1) Pipeline structure
- Use a single `azure-pipelines.yml` at the repo root with stages: `Build`, `Test`, `Publish`, `Deploy`.
- Sample (concise) pipeline outline:

```yaml
trigger:
	branches:
		include: [ main ]

pool:
	vmImage: 'ubuntu-latest'

stages:
	- stage: Build
		jobs:
			- job: FrontendBuild
				steps:
					- checkout: self
					- task: NodeTool@0
						inputs:
							versionSpec: '18'
					- script: |
							cd frontend
							npm ci
							npm run build
				displayName: Build frontend

			- job: BackendBuild
				steps:
					- checkout: self
					- script: |
							cd backend
							npm ci
							npm run build || true
				displayName: Build backend

	- stage: Deploy
		dependsOn: Build
		jobs:
			- deployment: DeployToApp
				environment: 'production'
				strategy:
					runOnce:
						deploy:
							steps:
								- task: AzureWebApp@1  # or AzureStaticWebApp for Next.js static export
									inputs:
										appName: 'YOUR-AZURE-APP-NAME'
										package: $(System.DefaultWorkingDirectory)/frontend/.next
```

2) Service connections & secrets
- In Azure DevOps Project Settings -> Service connections: create a connection to your Azure subscription (Service Principal) and to any container registry.
- Store secrets (DB connection string, API keys) in Azure Key Vault and link via a pipeline variable group (or use pipeline secrets). Use the `AzureKeyVault` task to fetch secrets at runtime.

3) Branch policies and PR validation
- Protect `main` with branch policies: require a successful build, at least one approver, and zero unresolved comments.
- Configure the pipeline to run for PRs (set `pr:` triggers or enable Build Validation) so every PR runs lint/tests.

4) Infrastructure as Code
- Keep resource provisioning in ARM/Bicep or Terraform and add a CI stage that can apply infra changes to non-prod environments. Use the service connection with least privilege.

5) Deployment strategy and rollback
- Use deployment slots or blue/green deployments for zero-downtime releases.
- Enable health checks and automatic rollback on failed health probes. Add post-deploy smoke tests in the pipeline.

6) Observability
- Push app logs and metrics to Application Insights or Log Analytics. Create alerts for error rate, high latency, and failed deployments.

Files to add in repo (suggested):
- `azure-pipelines.yml` — pipeline definition
- `infra/` — ARM/Bicep/Terraform templates
- `deploy/` — deployment helpers or scripts

This setup enables automated build/test/deploy, secure secret handling, protected branches, and safe rollouts via slots or IaC-driven infrastructure.

## Rules
- Time limit: 90 minutes
- No AI tools allowed
- You will explain your code live