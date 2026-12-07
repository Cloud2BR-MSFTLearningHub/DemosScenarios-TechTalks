# Azure OpenAI model availability and provisioned capacity

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Model availability, quota, and deployment capacity are different considerations. Check the [model availability documentation](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability), deployment type, region, and subscription before planning an application.

## Deployment options

Regional, Data Zone, and Global deployment options differ in where inference can be processed. Standard, provisioned, and batch options also differ in capacity and billing. Availability varies by model and region; see [deployment types](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types) and review [data processing locations](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy) against your requirements. A deployment type alone does not establish regulatory compliance or guarantee low latency.

## Pricing models

Standard deployments generally charge for usage, such as input and output tokens, at rates that vary by model and deployment type. Provisioned deployments charge for deployed provisioned throughput units (PTUs), whether or not they are fully used. Hourly billing is prorated for partial hours; an eligible reservation may discount matching deployed capacity. Consult current [pricing](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/) and [PTU billing guidance](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput-billing).

## When Azure OpenAI model availability PTU is not available

Having quota does not guarantee that provisioned capacity is available. Use the capacity information in the deployment experience and consider these options:

### Complete a capacity request

Check quota and request an increase if quota is insufficient. An approved increase does not itself reserve capacity. See [quota increase guidance](5_Quota_Increase.md) and [provisioned deployment onboarding](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/provisioned-get-started).

### Use a different model

Evaluate another supported model for quality, compatibility, security, cost, and capacity before changing your application.

### Use a different region/zones or global

Consider a different region or deployment type only after checking availability and your processing-location, privacy, latency, and contractual requirements.

### Attempt deployment at a different time

Capacity changes over time, so a later attempt might succeed, but availability is not guaranteed. Avoid relying on off-peak timing as a guarantee.

### Azure reserved instances

An Azure Reservation is a billing discount, **not a capacity reservation**. Microsoft recommends creating the provisioned deployment first, then purchasing an appropriately sized reservation for its deployed PTUs.

Reservation matching depends on deployment type, scope, and applicable regional rules. Global reservations can cover matching Global deployments across regions within scope; Regional and Data Zone reservations have region-matching requirements. Scope can be a resource group, subscription, management group, or shared billing scope. Uncovered deployed PTUs are billed hourly; unused reservation coverage remains a cost. See [reservation matching and billing](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput-billing) and [reservation purchasing guidance](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/microsoft-foundry).
