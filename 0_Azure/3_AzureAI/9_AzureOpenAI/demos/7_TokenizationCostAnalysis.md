# Azure OpenAI tokenization and cost analysis

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

## Cost analysis

Use [Cost Management](https://learn.microsoft.com/en-us/azure/foundry/how-to/analyze-costs-cost-management) to review costs by resource, meter, and applicable tags, create budgets and alerts, and export cost data. Cost data is not necessarily immediate. Appropriate cost-management permissions are required; access to a Foundry project alone does not grant billing access.

## Deployments type

Regional, Data Zone, and Global deployment types differ in processing location; Standard, Provisioned, and Batch have different capacity, latency, and billing models. Availability and prices depend on the model and region. See [deployment types](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types) and [pricing](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/).

## Billing models

- **Standard:** Usage-based rates can differ for input, output, cached input, and other features. Consult the pricing meter applicable to the model and deployment.
- **Provisioned:** Pay for deployed PTU capacity, regardless of utilization. Eligible reservations provide a discount but do not guarantee capacity. See [PTU billing](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput-billing).
- **Batch:** Supported workloads run asynchronously, with their own limits and pricing. Check the [batch documentation](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/batch).

## Tokenization

Tokens are units of model input or output, not necessarily whole words. Counts vary by model, language, and content. For a simplified text-only usage estimate:

```text
Estimated cost = (input tokens / pricing unit) x input rate
               + (output tokens / pricing unit) x output rate
```

Apply the published rate separately to each applicable category, such as cached input, and add other service charges. This estimate is not an invoice and does not model PTU charges. Use returned usage data where supported and reconcile estimates with actual billing.

## Optimization: best practices overview

Evaluate shorter prompts, relevant retrieved context, appropriate output limits, caching where supported, and smaller suitable models against quality and safety requirements. A model-specific output parameter may differ across APIs. Test changes with representative workloads rather than assuming savings.

## Cost tracking with API calls

Use the [Cost Management Query API](https://learn.microsoft.com/en-us/rest/api/cost-management/query/usage) or [exports](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-export-acm-data) for billing data. Select the correct billing scope and grant the identity the required Azure role. Prefer managed identity or a secure credential flow; never publish tokens, cookies, or secrets. Refer to the current API documentation for supported filters and request formats.

## Tagging resources demo

### Tagging the Azure OpenAI resource

Apply consistent Azure resource tags, such as `department`, in the Azure portal or through policy. Check [tag support and inheritance](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/enable-tag-inheritance) for your billing account and charges.

### Using tags in API calls

Azure resource tags are not created by adding a `user` field to an inference request. For shared resources, application-side telemetry can attribute token usage to a department for internal estimates, subject to privacy controls; it is not automatically an Azure billing tag or an invoice. Separate tagged resources may support resource-level allocation where appropriate.

### Generating billing reports based on tags

In Cost analysis, select the appropriate scope and group or filter by supported tags. Verify untagged charges, shared costs, and reservation costs before using the report for chargeback.

### Automating tagging with Azure Policy

Use appropriate built-in Azure Policy definitions to require or inherit tags, and validate their effect on new and existing resources. See [Azure Policy tag guidance](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-policies).
