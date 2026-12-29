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
- [Azure Database for PostgreSQL flexible server overview](https://learn.microsoft.com/en-us/azure/postgresql/overview)
- [PostgreSQL row security policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- [Azure Blob Storage overview](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blobs-introduction)
- [Azure Web PubSub overview](https://learn.microsoft.com/en-us/azure/azure-web-pubsub/overview)
- [Azure Functions SignalR Service bindings](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-signalr-service)
- [Microsoft Foundry overview](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry)
- [Application Insights observability overview](https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview)
- [Overview of Azure App Service](https://learn.microsoft.com/en-us/azure/app-service/overview)
- [App Service Builder overview (preview)](https://learn.microsoft.com/en-us/azure/app-service/app-service-builder-overview)
- [Azure Functions overview](https://learn.microsoft.com/en-us/azure/azure-functions/functions-overview)
- [Azure Container Apps overview](https://learn.microsoft.com/en-us/azure/container-apps/overview)
- [Deploy hybrid Next.js websites on Azure Static Web Apps](https://learn.microsoft.com/en-us/azure/static-web-apps/deploy-nextjs-hybrid)
- [Azure Developer CLI overview](https://learn.microsoft.com/en-us/azure/developer/azure-developer-cli/overview)
- [GitHub Actions for Azure](https://learn.microsoft.com/en-us/azure/developer/github/github-actions)

</details>

## Which Microsoft Service Should You Choose?

**Microsoft is competitive for full-stack web development, but the capability is distributed across services.** Azure Static Web Apps is the closest starting point for Git-based frontend hosting, pull-request previews, and managed serverless APIs. It is not a bundled backend platform: database, customer identity, data APIs, object storage, realtime, and AI are separate choices to provision and integrate. For a team that wants those capabilities together with minimal setup, this is a real difference in developer experience, not just a terminology distinction.

Use the following services together when needed:

| Capability | Microsoft service | What to know |
| --- | --- | --- |
| Frontend hosting and delivery | **Azure Static Web Apps** | Globally distributed static assets, GitHub and Azure DevOps integration, HTTPS, custom domains, and preview deployments. |
| HTTP APIs and business logic | **Azure Functions** | Managed Functions can be integrated with Static Web Apps; an existing API can be linked on Standard. |
| Application data | **Azure Database for PostgreSQL**, **Azure SQL Database**, or **Azure Cosmos DB** | Provision and manage a database separately; select a database for the workload's relational or document data needs. |
| Configuration-driven data APIs | **Data API builder** | Open-source engine for REST and GraphQL on supported databases; deploy and secure it separately. |
| Customer accounts and sign-in | **Microsoft Entra External ID** | Customer identity and access management for self-service registration, sign-in, and customer account management. |
| Simple built-in authentication | **Azure Static Web Apps** | Preconfigured GitHub and Microsoft Entra ID sign-in, plus route and role rules; custom registrations require Standard. |
| File uploads and object storage | **Azure Blob Storage** | Store and serve files and assets; implement authenticated upload/download flows and access rules in the application. |
| Realtime messaging | **Azure Web PubSub** or **Azure SignalR Service** | Managed WebSocket or SignalR infrastructure; publish changes from application code or events. |
| AI models and agents | **Microsoft Foundry** | Models, agents, and tools; integrate from the backend and configure access, cost, and observability separately. |
| Application monitoring | **Azure Monitor Application Insights** | Application telemetry, diagnostics, and alerts; instrument and configure the application as appropriate. |
| Full-stack server runtime | **Azure App Service** | Managed hosting for web applications, mobile backends, and REST APIs in supported runtimes or containers. |
| Containerized applications | **Azure Container Apps** | Managed serverless containers, microservices, event-driven jobs, and traffic splitting across revisions. |
| Infrastructure and developer automation | **Azure Developer CLI (`azd`)** | Templates, Bicep or Terraform infrastructure, provisioning, deployment, and CI/CD integration. |

!!! tip
    Start with Azure Static Web Apps when the frontend can be served as static assets and a separate API is acceptable. Choose Azure App Service when the full application needs a managed server runtime; choose Container Apps when a container-based architecture or event-driven jobs are central.

## How Competitive Is the Full-Stack Offering?

![Capability matrix contrasting native Static Web Apps integration with separately assembled Azure backend services](./images/azure-full-stack-capabilities.svg)

| Platform expectation | Microsoft capability | Integration and limitations |
| --- | --- | --- |
| One Git-driven app with frontend, server code, and previews | **Static Web Apps** for frontend and integrated HTTP APIs; **App Service** for a managed full-stack runtime | Static Web Apps does not provide a single backend project that automatically provisions database, auth, storage, and realtime. Its hybrid Next.js runtime is currently **preview**. |
| Managed PostgreSQL, SQL migrations, and backups | **Azure Database for PostgreSQL flexible server** | Managed PostgreSQL with configurable compute, backups, and point-in-time restore. The service is not automatically bundled with a frontend deployment; database branching and schema migrations require an explicit workflow. |
| Database branch per preview environment | **Azure PostgreSQL**, **GitHub Actions/Azure Pipelines**, and infrastructure as code | An application team can build isolated databases and migration workflows per preview. Microsoft does not document an automatic database branch tied to each Static Web Apps pull-request preview. |
| Authentication and user management | **Microsoft Entra External ID**; built-in **Static Web Apps** auth for simpler cases | External ID provides customer sign-up, sign-in, and account management. It is separate from the database; do not assume customer identity is passed to PostgreSQL automatically. |
| Generated data API and authorization | **Data API builder** with a supported database | REST and GraphQL CRUD can be configured without hand-writing every endpoint. Deploy, secure, and connect it separately; it is not the retired Static Web Apps database feature. |
| Identity-aware row access | **PostgreSQL row-level security (RLS)** plus API or Data API builder authorization | PostgreSQL supports RLS; an application or API must establish an appropriate role or identity context. Do not assume the browser's identity is automatically available to SQL policies. |
| Realtime data subscriptions | **Azure Web PubSub** or **Azure SignalR Service**; **Azure Cosmos DB change feed** for supported Cosmos DB APIs | Managed realtime messaging is available, but PostgreSQL table-change subscriptions are not automatically exposed to browsers by Static Web Apps or Data API builder. An event pipeline and authorization model must be designed if needed. |
| Storage and uploads | **Azure Blob Storage** plus backend authorization | The service provides object storage and browser access; the application decides upload permissions, file ownership, and scoped access. Not a frontend-provisioned storage feature. |
| AI and agent development | **Microsoft Foundry** and **Azure AI services** | Microsoft offers models, agents, and tools, but they are separate integrations; access, budgets, and observability must be configured. |
| One command, agent workflows, and team delivery | **Azure Developer CLI (`azd`)**, **GitHub Actions**, and **Azure Pipelines** | Provisioning and deployment can be automated through templates and workflows. A unified CLI is not the same as a single product plan, managed backend, or shared database and preview lifecycle. |

**Bottom line:** Azure can implement the capability stack and provides strong managed services. The main gap is a **single opinionated backend platform** that automatically couples schema migrations, database branches, end-user identity, row-level authorization, data APIs, and preview environments. Static Web Apps alone is not that product; App Service Builder is a separate public preview for development and test, not a production substitute. If simplicity and speed of integration are the deciding factors, this is a real trade-off.

## Build an End-to-End Backend

| Layer | Suggested Microsoft composition | Responsibility to make explicit |
| --- | --- | --- |
| Frontend and API gateway | **Azure Static Web Apps** and an HTTP API in **Azure Functions** | Route `/api` to the chosen backend; validate the API duration, plan, and linked-backend limits. |
| Database | **Azure Database for PostgreSQL flexible server** | Configure networking, backups, restore tests, least privilege, and migration tooling. |
| Data access | **Data API builder** or custom **Azure Functions** API | Define exposed entities and roles; validate ownership, tenant boundaries, and row security. |
| Customer identity | **Microsoft Entra External ID** for external customer accounts | Establish token validation, claims mapping, application roles, and a secure identity-to-database design if using RLS. |
| Files | **Azure Blob Storage** | Keep private content private; issue scoped upload/download access from a backend and use separate environments where appropriate. |
| Realtime | **Azure Web PubSub** or **Azure SignalR Service** | Publish authorized updates from application logic or a change feed; do not expose a raw database subscription to every client. |
| AI | **Microsoft Foundry** | Keep model credentials on the backend; design authorization, usage limits, and telemetry. |
| Delivery and operations | **GitHub Actions** or **Azure Pipelines**, **Azure Developer CLI**, and **Application Insights** | Automate infrastructure and migrations, separate preview data, and monitor releases and costs. |

The services can share a project and a deployment workflow, but they still have separate configurations, permissions, quotas, and billing. For budgeting, price the actual database, hosting plan, storage, realtime, AI, and operational services selected; do not assume a single platform price covers all of them.

## What a Full-Stack Application Looks Like

![Azure architecture: repository changes deploy to Static Web Apps, which connects to Functions, Microsoft Entra External ID, and PostgreSQL](./images/azure-full-stack-architecture.png)

*Conceptual architecture. The diagram shows service responsibilities, not a requirement to expose a database directly to a browser.*

1. **Repository:** GitHub or Azure DevOps supplies the source. Azure Static Web Apps creates a deployment workflow for the watched branch and supports pull-request previews.
2. **Frontend:** Azure Static Web Apps hosts static assets and supports globally distributed delivery. The browser requests the application through HTTPS.
3. **API:** A managed Azure Functions API can handle HTTP requests under `/api`. Use Azure Functions, App Service, Container Apps, or API Management as a linked backend when supported by the chosen plan and architecture.
4. **Identity:** Use built-in Static Web Apps authentication when its provider and role model fit. For customer registration and account management, evaluate a dedicated Microsoft Entra External ID external tenant and design the application integration explicitly.
5. **Data:** Put business data in a managed database. Prefer a backend API to validate authorization and database access; do not expose database credentials to frontend code. Data API builder can replace common CRUD API code when it fits the security and data model. Use PostgreSQL RLS when appropriate, but explicitly design how verified customer identity is mapped to database permissions or claims.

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
