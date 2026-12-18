# Azure Support Plans - Overview 

Costa Rica

[![GitHub](https://badgen.net/badge/icon/github?icon=github&label)](https://github.com)
[![GitHub](https://img.shields.io/badge/--181717?logo=github&logoColor=ffffff)](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-01-29

----------

> `Azure Support plans` are designed to provide technical support, guidance, and resources to help you effectively manage and optimize your Azure services. These plans range from basic self-help resources to comprehensive,
> enterprise-level support with proactive guidance and fast response times for critical issues. Offers a range of support plans to meet the needs of different users, from developers just starting their
> cloud journey to large organizations running business-critical applications.

<details>
<summary><b> List of References </b> (Click to expand)</summary>

- [Azure Support Plans](https://azure.microsoft.com/en-us/support/plans/)
- [How to create an Azure support request - Azure portal](https://learn.microsoft.com/en-us/azure/azure-portal/supportability/how-to-create-azure-support-request)
  
</details>

<details>
<summary><b> Table of Content </b> (Click to expand)</summary>

- [Azure Support Plans Comparison](#azure-support-plans-comparison)
- [Create an Azure support request](#create-an-azure-support-request)
    - [Open from the Azure portal global header](#open-from-the-azure-portal-global-header)
    - [Open from a specific resource](#open-from-a-specific-resource)


</details>

## Azure Support Plans Comparison

> - **Basic**: Provides access to self-help resources, including documentation, how-to videos, and community support. Ideal for users who need basic assistance and guidance. <br/>
> - **Developer**: Offers email support during business hours for trial and non-production environments. Suitable for developers and small teams testing Azure services. <br/>
> - **Standard**: Provides 24/7 technical support by email and phone for production workloads. Includes faster response times for critical issues and general architecture guidance. <br/>
> - **Professional Direct**: Designed for business-critical environments, offering 24/7 technical support, faster response times, and proactive guidance from a pool of ProDirect delivery managers. Includes webinars and architecture support. <br/>
> - **Enterprise**: Tailored for large organizations requiring comprehensive support across multiple Microsoft products. Includes dedicated account management, custom response times, and extensive proactive services.

| **Support Plan**      | **Price**          | **Scope**                          | **Response Time**                          | **Features**                                                                                      |
|-----------------------|--------------------|------------------------------------|--------------------------------------------|---------------------------------------------------------------------------------------------------|
| **Basic**             | Included for all Azure customers | All Azure customers                | Not applicable                             | 24/7 self-help resources, Azure Advisor, Azure Health status and notifications|
| **Developer**         | $29 per month      | Trial and non-production environments | Within 8 business hours (Sev C)            | Email support during business hours, general architecture guidance                                |
| **Standard**          | $100 per month     | Production workload environments   | Sev C: Within 8 hours, Sev B: Within 4 hours, Sev A: Within 1 hour | 24/7 technical support by email and phone, general architecture guidance|
| **Professional Direct** | $1,000 per month  | Business-critical dependence       | Sev C: Within 4 hours, Sev B: Within 2 hours, Sev A: Within 1 hour | 24/7 technical support, architecture guidance from ProDirect delivery managers, webinars, proactive guidance |
| **Enterprise**        | Custom pricing     | Organization-wide support          | Custom response times based on agreement   | Comprehensive support across Azure, Microsoft 365, and Dynamics 365, dedicated account management |

## Create an Azure support request

Azure support requests can be opened in the Azure portal from the global header or from the Help menu on a resource. Subscription management support is unlimited, while technical support requires an applicable support plan.

> [!IMPORTANT]
> To create a support request for a subscription, you must have Owner, Contributor, or Support Request Contributor access at subscription scope. A custom role can also be used if it grants Microsoft.Support/* permissions. Account-specific changes may require the account billing administrator.

<img src="./media/azure-support-request-workflow.svg" alt="Workflow for checking access, choosing an entry point, describing a problem, reviewing solutions, and submitting an Azure support request" width="900">

### Open from the Azure portal global header

1. Open [the Azure portal](https://portal.azure.com).
2. Select **?** in the global header and briefly describe the issue.
3. Review the suggested solutions and any automated diagnostic checks.
4. If no solution resolves the issue, select **Create a support request**.

### Open from a specific resource

1. Open the affected Azure resource.
2. In the resource menu, expand **Help** and select **Support + Troubleshooting**.
3. Describe the issue and review the available solutions.
4. Select **Create a support request** or **New support request** when the case should be escalated.

### Complete the support request

- **Problem description:** Select the issue type, affected subscription, service, problem type, and problem subtype. Use the category that most closely matches the issue.
- **Recommended solutions:** Review Microsoft-generated recommendations and diagnostics. Return to the request if the issue remains unresolved.
- **Additional details:** Explain when the issue started, reproduction steps, affected resources, expected behavior, and actual behavior. Upload logs or browser traces when useful.
- **Advanced diagnostics:** Choose whether Microsoft Support may collect advanced diagnostic information or, for supported VM cases, a memory dump.
- **Severity and contact:** Select the support plan and severity based on business impact, then provide a preferred contact method and support language.
- **Review and create:** Verify the subscription, service, details, diagnostics consent, severity, and contact information before selecting **Create**.

Do not include passwords, secrets, or confidential customer data in the support request. Use Microsoft Learn's [support request guidance](https://learn.microsoft.com/en-us/azure/azure-portal/supportability/how-to-create-azure-support-request) for current portal steps and access requirements.

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
