# Microsoft Marketplace - Overview

Costa Rica

[![GitHub](https://badgen.net/badge/icon/github?icon=github&label)](https://github.com/)
[![GitHub](https://img.shields.io/badge/--181717?logo=github&logoColor=ffffff)](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-11-16

----------


<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Azure Marketplace](https://marketplace.microsoft.com/)
- [Claude models in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/claude-models)
- [Claude consumption units billing in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/claude-models-billing)
- [Step 1 - Prepare your account for private offers](https://learn.microsoft.com/en-us/marketplace/private-offers-pre-check)
- [Use the private offer eligibility report](https://learn.microsoft.com/en-us/marketplace/private-offers-eligibility-report)

> [!IMPORTANT]
> These notes are a learning guide. Confirm current offer terms, eligibility, pricing, availability, and deployment requirements in the official documentation and with your account team.

</details>

Microsoft Marketplace brings together Microsoft and partner offers that customers can discover, purchase, and manage through their Microsoft commercial relationship. These notes support conversations about purchasing, billing, and deploying marketplace solutions.

<details>
<summary><b>Table of Contents</b> (Click to expand)</summary>

- [Demos](#demos)
- [Conversation Topics](#conversation-topics)
- [Private Offers: Eligibility and Account Preparation](#private-offers-eligibility-and-account-preparation)
- [References](#references)

</details>

## Demos

1. [How to purchase Claude through Azure Marketplace](./demos/0_How-to-purchase-Claude-through-Marketplace.md)
2. [Microsoft Commercial Licensing Agreements](./demos/1_Microsoft-Licensing-Agreement-Types.md)

## Conversation Topics

- Identify the offer, publisher, and customer workload.
- Confirm the Azure billing account, subscription permissions, offer terms, and any purchasing policies.
- Discuss consumption-based billing, cost visibility, applicable commitments, and private offers.
- Validate deployment, data handling, support, and governance requirements before production use.

## Private Offers: Eligibility and Account Preparation

Before requesting or accepting a private offer, use the [account preparation guide](https://learn.microsoft.com/en-us/marketplace/private-offers-pre-check) and the [private offer eligibility report](https://learn.microsoft.com/en-us/marketplace/private-offers-eligibility-report):

1. In the Azure portal, go to **Marketplace > Private offer management > Check eligibility**. Have the person who intends to accept or purchase the offer run the report, and select the subscriptions to evaluate in the portal's subscription filter.
2. Review the eligible subscription and its **Billing Account ID** in the downloadable CSV; provide that ID to the seller when requesting a private offer. The report also helps identify purchase controls, Azure policies, and private Marketplace rules that could block a purchase. It is not a complete assessment of single-click purchase-time access or subscription creation.
3. Confirm the billing account type, that Marketplace purchases are enabled with a valid payment instrument, and that the intended subscription is eligible. The report identifies subscriptions linked to Cloud Solution Provider (CSP) accounts as ineligible for private offers or private plans.
4. Verify who can accept the offer and who can purchase or subscribe; these roles can differ by agreement and offer type. For single-click purchase, review the separate billing-authority and checkout requirements. If a private Marketplace is enabled for the tenant, check whether its administrator must approve the offer's plans or enable the **Enable private products** collection rule.

The report evaluates account configuration and access; it does not replace the offer terms, organizational approvals, or the applicable purchasing requirements.


<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1494-limegreen" alt="Total views">
  <p>Refresh Date: 2026-11-16</p>
</div>
<!-- END BADGE -->
