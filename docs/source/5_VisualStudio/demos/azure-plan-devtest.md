# Azure Plan for Dev/Test and Visual Studio agreements

Atlanta, USA

[![GitHub](https://badgen.net/badge/icon/github?icon=github&label)](https://github.com) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-01-29

----------

<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Azure Plan for DevTest](https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0148g/)
- [Azure Dev/Test pricing](https://azure.microsoft.com/en-us/pricing/dev-test/)
- [Azure credits for Visual Studio subscribers](https://azure.microsoft.com/en-us/pricing/member-offers/credit-for-visual-studio-subscribers/)
- [Microsoft Customer Agreement](https://www.microsoft.com/licensing/how-to-buy/microsoft-customer-agreement)
- [Enterprise Agreement](https://www.microsoft.com/licensing/docs/view/Enterprise-Agreement)
- [Visual Studio licensing guidance](https://www.microsoft.com/licensing/guidance/Visual-Studio)

</details>

**Purpose:** Explain how Azure Dev/Test pricing relates to Visual Studio subscriptions, Microsoft Customer Agreements, Enterprise Agreements, monthly Azure credits, and development-only Azure use.

## Short answer

The Azure Plan for Dev/Test offer is for active Visual Studio subscribers who sign a Microsoft Customer Agreement. It provides discounted Dev/Test rates and access to development-focused Azure resources and images.

The Enterprise DevTest offer is the separate Enterprise Agreement option. It is available only to Enterprise Agreement customers.

Both offers are intended for development and testing. Production workloads should use the appropriate standard Azure plan or another valid agreement and purchase option.

<p align="center">
  <img src="./images/azure-devtest-agreement-relationship.png" alt="Azure Dev/Test offers and Visual Studio agreement relationship" width="900">
</p>

*Figure 1 — Agreement type and Visual Studio subscription status determine which Dev/Test option applies.*

## Agreement relationship

| Agreement or purchase relationship | Azure Dev/Test option | Primary restriction |
|---|---|---|
| Microsoft Customer Agreement with active Visual Studio subscriber | Azure Plan for Dev/Test (MS-AZR-0148G) | Development and testing only |
| Enterprise Agreement | Enterprise DevTest offer | Development and testing scenarios under the EA offering |
| Visual Studio subscriber with standard Azure credits | Azure monthly Azure credits | Separate from Dev/Test subscription discounts |
| Azure customer with no eligible Visual Studio subscription | Standard Azure Plan or other applicable offer | Dev/Test offer not normally available |

The monthly Azure credit for Visual Studio subscribers is not an Azure Plan for Dev/Test subscription. It is a separate benefit. Use it for light individual Dev/Test, learning, prototyping, and proof of concepts. Azure Plan for Dev/Test is better suited to medium-to-heavy individual or team workloads.

## Visual Studio eligibility

The Azure Plan for Dev/Test is restricted to active Visual Studio subscribers. The Visual Studio account or organization must also have Azure administrator permissions to set up the subscription.

Before creating the subscription:

- Confirm the Visual Studio subscription is active.
- Confirm the intended account owns or can administer the Azure relationship.
- Confirm the Microsoft Customer Agreement is signed.
- Confirm the billing account and Azure subscription scope.
- Identify every Azure administrator or team member who may create Dev/Test subscriptions.
- Confirm no production workload is planned in the Dev/Test subscription.

## Lower rates and included software

Azure Plan for Dev/Test provides lower Dev/Test rates for eligible services. Examples include Windows Virtual Machines, App Service, Cloud Services, Azure HDInsight, Logic Apps, and Azure SQL Database.

The Visual Studio subscription software that can be used for development and testing on Azure Virtual Machines may be available without an additional charge for that software. This can include Windows Server and SQL Server, subject to the Visual Studio subscription entitlement and supported product list.

The customer is still charged for the discounted VM compute and any additional Azure resources, storage, networking, public IP, backup, support, or third-party licensing.

## Usage restrictions

Azure Plan for Dev/Test is exclusively for application development and testing.

Do not use it for:

- Production websites or APIs
- Production customer data
- 24/7 business-critical workloads
- Disaster recovery as the primary production dependency
- Commercial resale or hosting outside the approved terms
- Any use not permitted by the offer terms or Visual Studio agreement

The subscription does not carry a financially backed service-level agreement for Dev/Test usage, except for eligible Azure DevOps use.

## Choosing the right Azure subscription

<p align="center">
  <img src="./images/azure-devtest-subscription-choice.png" alt="Choosing an Azure Dev/Test subscription" width="900">
</p>

*Figure 2 — Match agreement, subscriber status, workload, and usage pattern to the right Azure subscription.*

Use this decision:

1. If the customer has an Enterprise Agreement, ask whether the Enterprise DevTest offer is available and applicable.
2. If the customer signs through a Microsoft Customer Agreement, confirm whether an active Visual Studio subscriber will own and administer the Azure Plan for Dev/Test.
3. If the use is light and individual, consider monthly Azure credits for skill-building or experimentation.
4. If the use is medium or heavy and team-based, consider Azure Plan for Dev/Test.
5. If the workload is production or has an uptime requirement, use the standard Azure Plan or an applicable production offer.

## Visual Studio account setup

The Visual Studio account owner or an authorized administrator can create Azure Plan for Dev/Test subscriptions. Microsoft documentation indicates that the administrator can set up subscriptions and that multiple subscriptions can support developer teams.

Implementation steps:

1. Confirm the Visual Studio account is active.
2. Confirm the administrator owns or can manage the Azure billing relationship.
3. Confirm the Microsoft Customer Agreement or Enterprise Agreement scope.
4. Create the Dev/Test subscription.
5. Assign cost, resource, and security owners.
6. Apply Dev/Test-only policies and naming standards.
7. Configure resource groups, budgets, alerts, and spending limits.
8. Prevent production identities, data, and dependencies from being used.
9. Review usage and policy monthly.

## Cost and governance

Recommended controls:

- Separate Dev/Test subscriptions from production subscriptions.
- Enforce tags for team, owner, environment, and cost center.
- Set budgets and anomaly alerts.
- Deallocate or delete non-running VMs.
- Use Azure Policy to prohibit production-only deployments.
- Use Azure Advisor and Cost Management for optimization.
- Review service pricing and Azure Hybrid Benefit separately.
- Do not compare the Dev/Test discount with Azure credits as if they were the same benefit.

## Demonstration checklist

- [ ] Identify whether the customer has a Microsoft Customer Agreement or Enterprise Agreement.
- [ ] Confirm active Visual Studio subscription status.
- [ ] Confirm the Visual Studio account owns or administers Azure.
- [ ] Confirm workload is development or testing only.
- [ ] Decide between Azure credits and Azure Plan for Dev/Test.
- [ ] Select Enterprise DevTest if the organization is an EA customer.
- [ ] Create separate Dev/Test subscriptions for teams.
- [ ] Apply budgets, tags, and policy controls.
- [ ] Confirm included software coverage in the Visual Studio subscription.
- [ ] Confirm no SLA is relied on for Dev/Test resources.
- [ ] Confirm Azure DevOps services retain their applicable terms.
- [ ] Review the offer terms before production migration.

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
