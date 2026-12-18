# Zero True-Up for Azure and Enterprise Agreement licensing

Atlanta, USA

[GitHub](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-12-18

----------


<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Enterprise Agreement True-up Guide, Microsoft](https://download.microsoft.com/download/A/7/8/A7833242-4E4A-47BC-BD47-BA039D166D3B/Enterprise_Agreement_True-up_Guide.pdf)
- [Enterprise Agreement True-up Guide download page](https://www.microsoft.com/en-us/download/details.aspx?id=14452)
- [Review your Azure Enterprise Agreement bill](https://learn.microsoft.com/en-us/azure/cost-management-billing/understand/review-enterprise-agreement-bill)
- [Understand Azure Enterprise Agreement administrative roles](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/understand-ea-roles)

</details>

A **zero true-up** means an organization reports no net increase that requires a new Enterprise Agreement true-up purchase or subscription order for the reporting period. It does not mean Azure spending is free, that Azure usage stops, or that the organization should ignore Azure billing.

This is an operational overview, not a legal or compliance determination. The applicable Enterprise Agreement, amendments, Microsoft Product Terms, enrollment type, and reseller or Microsoft account team guidance control.

<details>
<summary><b>Table of Content</b> (Click to expand)</summary>

- [What zero true-up means](#what-zero-true-up-means)
- [Azure versus on-premises reconciliation](#azure-versus-on-premises-reconciliation)
- [How to verify zero true-up](#how-to-verify-zero-true-up)
- [Azure EA monthly review](#azure-ea-monthly-review)
- [Zero true-up process](#zero-true-up-process)
- [Checklist](#checklist)

</details>

## What zero true-up means

At an Enterprise Agreement anniversary, Microsoft guidance asks customers to reconcile licensed deployment and usage since the previous true-up. The customer compares current usage with the quantities already reported or purchased.

A zero true-up is reasonable when the reconciled result shows no additional qualifying:

- Qualified users or devices.
- Servers, processors, or core-based deployments.
- Client Access License requirements.
- Online Services license reservations or usage growth.
- Virtualized server or desktop deployments.
- Applications or server products newly used or installed during the period.
- License transitions that require reporting.

It is also possible to submit a zero true-up even if assets changed. A replacement, removal, or license reduction may keep net growth at zero. Decreases are only eligible where the agreement or product licensing rules allow reductions.

## Azure versus on-premises reconciliation

| Area | What to reconcile | Typical timing |
|---|---|---|
| On-premises Enterprise products | Qualified users, devices, and enterprise desktop or server products | Annual true-up at the agreement anniversary |
| Server and cloud products | Servers, processors, subscriptions, and CALs used or installed | Annual true-up unless the agreement requires another process |
| Online Services | Reservations and usage growth eligible for true-up | Annual true-up or annual order, depending on the enrollment |
| Azure consumption | Azure usage, Azure Prepayment credit, overage, and Marketplace charges | Monthly billing and Azure EA usage review |
| Subscription enrollments | Total subscription counts, growth, and eligible reductions | Annual order rather than traditional true-up |

<img src="./media/zero-true-up-reconciliation.svg" alt="Diagram comparing annual Enterprise Agreement true-up reconciliation with monthly Azure EA billing review" width="900">

Azure consumption can continue to produce a monthly EA invoice even when there is no new software entitlement to true-up. For an EA, Azure Prepayment credits can cover usage. Usage beyond the credit or Marketplace charges that are not covered by the credit may create a charge or overage on the invoice.

Do not treat the Azure monthly usage report as the complete Enterprise Agreement software true-up inventory. The EA true-up can include on-premises products and license transitions that do not appear as ordinary Azure usage charges.

## How to verify zero true-up

Use both inventory data and agreement records:

1. Export the last reported true-up or annual order quantities.
2. Inventory servers, devices, qualified users, virtual machines, clusters, and applications.
3. Identify the service date and product or license version for newly deployed assets.
4. Compare current deployment with the prior inventory by product category.
5. Reconcile terminated, replaced, or moved assets.
6. Review Online Services reservations and subscription counts.
7. Confirm whether license reductions or transitions are permitted.
8. Ask the reseller, Microsoft account team, or an authorized Software Asset Management partner to review uncertain licensing constructs.

```mermaid
flowchart LR
    A[Prior true-up quantities] --> C[Compare inventory]
    B[Current licensed assets] --> C
    C{Net increase?}
    C -->|Yes| D[Submit true-up order]
    C -->|No| E[Document zero true-up]
    C -->|Uncertain| F[Review with partner or account team]
    E --> G[Retain evidence and invoice records]
```

A pilot environment that reaches production, a server that is placed into hot or warm disaster recovery, or a newly virtualized deployment can change licensing requirements even when the organization is not paying for additional Azure resource consumption.

## Azure EA monthly review

Enterprise Agreement customers should review Azure billing separately from the annual licensing true-up:

- Open **Cost Management + Billing** in the Azure portal.
- Select the EA billing scope.
- Review **Usage + Charges** and the period's usage details.
- Compare the Azure portal's usage summary with the invoice.
- Check Azure Prepayment credit, usage against that credit, service overage, and separately billed services.
- Review Marketplace purchases and usage.
- Download Usage Details, Marketplace Charge, Price Sheet, and Balance and Summary reports as needed.

For indirect enrollments, the reseller or channel partner may control or augment billing views, and current policy settings determine whether department administrators or account owners can see costs.

## Zero true-up process

| Step | Owner | Evidence |
|---|---|---|
| Confirm reporting date | EA administrator, reseller, or account team | Agreement anniversary and enrollment terms |
| Inventory assets | SAM, IT operations, and application owners | Server, device, user, virtualization, and application records |
| Compare quantities | License administrator | Prior order, annual report, and current inventory |
| Verify exclusions or reductions | Microsoft account team or partner | Product Terms and agreement-specific guidance |
| Submit or confirm zero report | EA administrator or authorized channel | True-up submission and confirmation record |
| Reconcile Azure billing | Finance and Azure billing owner | Usage details, invoice, credits, overage, and Marketplace charges |
| Retain evidence | License administration | Inventory snapshots, correspondence, and purchase history |

## Checklist

- Confirm that the organization knows the correct enrollment and anniversary date.
- Record the previous true-up or annual order quantities.
- Compare the current qualified user and device counts.
- Review server, processor, core, cluster, virtualization, and disaster recovery usage.
- Reconcile Online Services subscriptions and license reservations.
- Identify pilots that reached production.
- Verify transitions between on-premises licenses and subscriptions.
- Confirm whether a subscription enrollment requires an annual order instead of a standard true-up.
- Review Azure usage charges separately from software licensing growth.
- Download and retain usage, credit, invoice, and Marketplace reports.
- Obtain written confirmation from the reseller or Microsoft account team when the licensing result is uncertain.

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-12-18</p>
</div>
<!-- END BADGE -->
