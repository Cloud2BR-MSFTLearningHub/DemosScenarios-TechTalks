# Azure for Full-Stack Web Apps

Atlanta, USA

[GitHub](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-12-29

----------



<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [What is Azure Static Web Apps?](https://learn.microsoft.com/en-us/azure/static-web-apps/overview)
- [Azure Static Web Apps hosting plans](https://learn.microsoft.com/en-us/azure/static-web-apps/plans)
- [Overview of API support in Azure Static Web Apps](https://learn.microsoft.com/en-us/azure/static-web-apps/apis-overview)
- [Preview environments in Azure Static Web Apps](https://learn.microsoft.com/en-us/azure/static-web-apps/preview-environments)
- [Authenticate and authorize Static Web Apps](https://learn.microsoft.com/en-us/azure/static-web-apps/authentication-authorization)
- [Connecting to a database with Azure Static Web Apps: retirement notice](https://learn.microsoft.com/en-us/azure/static-web-apps/database-overview)
- [What is Data API builder?](https://learn.microsoft.com/en-us/azure/data-api-builder/overview)
- [Microsoft Entra External ID: external tenant overview](https://learn.microsoft.com/en-us/entra/external-id/customers/overview-customers-ciam)
- [Overview of Azure App Service](https://learn.microsoft.com/en-us/azure/app-service/overview)
- [App Service Builder overview (preview)](https://learn.microsoft.com/en-us/azure/app-service/app-service-builder-overview)
- [Azure Functions overview](https://learn.microsoft.com/en-us/azure/azure-functions/functions-overview)
- [Azure Container Apps overview](https://learn.microsoft.com/en-us/azure/container-apps/overview)
- [Deploy hybrid Next.js websites on Azure Static Web Apps](https://learn.microsoft.com/en-us/azure/static-web-apps/deploy-nextjs-hybrid)
- [Azure Developer CLI overview](https://learn.microsoft.com/en-us/azure/developer/azure-developer-cli/overview)

</details>

## Which Microsoft Service Should You Choose?

**Azure Static Web Apps is the closest starting point for a Git-based, managed web-app workflow:** deploy a frontend, add a serverless API, and use pull-request previews. It provides a unified experience for those parts of a project, but it is not a single platform for every backend, identity, data, and AI capability.

Use the following services together when needed:

| Capability | Microsoft service | What to know |
| --- | --- | --- |
| Frontend hosting and delivery | **Azure Static Web Apps** | Globally distributed static assets, GitHub and Azure DevOps integration, HTTPS, custom domains, and preview deployments. |
| HTTP APIs and business logic | **Azure Functions** | Managed Functions can be integrated with Static Web Apps; an existing API can be linked on Standard. |
| Application data | **Azure Database for PostgreSQL**, **Azure SQL Database**, or **Azure Cosmos DB** | Provision and manage a database separately; select a database for the workload's relational or document data needs. |
| Configuration-driven data APIs | **Data API builder** | Open-source engine for REST and GraphQL on supported databases; deploy and secure it separately. |
| Customer accounts and sign-in | **Microsoft Entra External ID** | Customer identity and access management for self-service registration, sign-in, and customer account management. |
| Simple built-in authentication | **Azure Static Web Apps** | Preconfigured GitHub and Microsoft Entra ID sign-in, plus route and role rules; custom registrations require Standard. |
| Full-stack server runtime | **Azure App Service** | Managed hosting for web applications, mobile backends, and REST APIs in supported runtimes or containers. |
| Containerized applications | **Azure Container Apps** | Managed serverless containers, microservices, event-driven jobs, and traffic splitting across revisions. |
| Infrastructure and developer automation | **Azure Developer CLI (`azd`)** | Templates, Bicep or Terraform infrastructure, provisioning, deployment, and CI/CD integration. |

!!! tip
    Start with Azure Static Web Apps when the frontend can be served as static assets and a separate API is acceptable. Choose Azure App Service when the full application needs a managed server runtime; choose Container Apps when a container-based architecture or event-driven jobs are central.

## What a Full-Stack Application Looks Like

![Azure architecture: repository changes deploy to Static Web Apps, which connects to Functions, Microsoft Entra External ID, and PostgreSQL](./images/azure-full-stack-architecture.png)

*Conceptual architecture. The diagram shows service responsibilities, not a requirement to expose a database directly to a browser.*

1. **Repository:** GitHub or Azure DevOps supplies the source. Azure Static Web Apps creates a deployment workflow for the watched branch and supports pull-request previews.
2. **Frontend:** Azure Static Web Apps hosts static assets and supports globally distributed delivery. The browser requests the application through HTTPS.
3. **API:** A managed Azure Functions API can handle HTTP requests under `/api`. Use Azure Functions, App Service, Container Apps, or API Management as a linked backend when supported by the chosen plan and architecture.
4. **Identity:** Use built-in Static Web Apps authentication when its provider and role model fit. For customer registration and account management, evaluate a dedicated Microsoft Entra External ID external tenant and design the application integration explicitly.
5. **Data:** Put business data in a managed database. Prefer a backend API to validate authorization and database access; do not expose database credentials to frontend code. Data API builder can replace common CRUD API code when it fits the security and data model.

## Deployment and Release Workflow

| Need | Microsoft approach |
| --- | --- |
| Publish from a Git repository | Azure Static Web Apps integrates with GitHub and Azure DevOps; deploy changes from the watched branch. |
| Review changes before merging | Pull requests get temporary preview deployments that disappear when the PR closes; named or branch environments are also available. |
| Deploy a server-rendered application | Azure App Service can host a supported application runtime. Static Web Apps also documents a hybrid Next.js option, currently in **preview**; validate restrictions before adopting it. |
| Promote a tested version | On supported App Service tiers, deployment slots let you validate a release and swap staging with production; a swap can be reversed if needed. |
| Route traffic between versions | Azure Container Apps supports revisions and traffic splitting; this is distinct from Static Web Apps pull-request previews. |
| Automate provisioning | Use Azure Developer CLI templates and Bicep or Terraform, and integrate deployment into GitHub Actions or Azure Pipelines. |

Preview environments do not automatically clone data or identity resources. Keep preview traffic away from production data; create separate test data and explicit policies for nonproduction access.

## Choose a Hosting Path

![Azure hosting decision guide: Static Web Apps, App Service, and Container Apps, with an App Service Builder preview warning](./images/azure-web-app-decision-guide.png)

*The paths are alternatives to evaluate, not a required migration sequence.*

| If your application needs... | Start with... |
| --- | --- |
| React, Vue, Angular, Svelte, or static export from a framework; Git-based deploys and previews | **Azure Static Web Apps** |
| A managed web runtime, a full-stack framework, a long-running API, or standard deployment slots | **Azure App Service** |
| Containers, microservices, HTTP-triggered APIs, background jobs, or event-driven processing | **Azure Container Apps** |
| A fast source-to-app experiment with a manifest and versioned deployments | **App Service Builder (public preview)**; Microsoft currently documents it for development and test only, not production. |

App Service Builder is a separate preview product from standard Azure App Service. Do not assume its preview features, pricing terms, or service guarantees apply to standard App Service.

## Important Limits and Migration Notes

### Database connections in Static Web Apps are retired

Microsoft documents that **Static Web Apps Database Connections ended November 30, 2025**. Do not use it for a new implementation or assume older tutorials still describe a supported feature. The retirement does not remove managed databases or Data API builder as separate products.

For a new project:

1. Provision Azure Database for PostgreSQL, Azure SQL, or Azure Cosmos DB according to data requirements.
2. Implement an Azure Functions, App Service, or Container Apps API when you need application logic or ownership checks.
3. Alternatively, evaluate separately deployed Data API builder for configuration-driven REST and GraphQL CRUD on supported databases.
4. Configure database networking, identity, secrets, and least-privilege access; test whether the API can reach the database from its runtime.
5. If migrating an existing application, replace the retired database-connection path and update callers before removing the old configuration.

### API and plan constraints

- Static Web Apps allows **one linked backend type per environment**; bring-your-own APIs require **Standard**.
- The API route prefix is `/api`; HTTP is supported, WebSockets are not supported for those integrated APIs, and the documented per-request maximum duration is **45 seconds**.
- Bring-your-own API backends cannot be linked to a Static Web Apps pull-request environment. Plan separate test data or APIs when previews need them.
- The Static Web Apps Free plan has limits and no SLA; Standard provides production-oriented capabilities and separate feature limits. Review current quotas and pricing.
- The default Microsoft Entra ID provider is not restricted to your own tenant by default. Configure a custom provider when tenant restriction is required.
- Static Web Apps hybrid Next.js support is documented as **preview** and has explicit limitations, including linked API support, SWA CLI emulation, and incremental image caching. Evaluate these before choosing it for a production application.

## Recommended Starting Point

1. Create an Azure Static Web Apps resource from the Azure portal and connect it to a GitHub or Azure DevOps repository.
2. Use a supported frontend preset and verify the generated workflow builds and deploys the frontend.
3. Add a managed Azure Functions HTTP API if application logic is needed; use Standard when an existing API must be linked.
4. Choose a managed database, then implement a secure API path for database operations; do not rely on the retired Static Web Apps database-connection feature.
5. Decide whether built-in authentication is sufficient or whether you need an external customer-identity tenant; test sign-in and role boundaries.
6. Configure preview behavior and nonproduction data, then validate authorization and deployment behavior in a pull request.
7. Set up monitoring, error tracking, budgets, and environment-specific configuration before production use.

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
