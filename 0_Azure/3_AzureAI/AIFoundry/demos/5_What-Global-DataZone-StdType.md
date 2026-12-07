# Choosing Global, Regional, and Data Zone deployment types

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

## Overview

For Azure OpenAI models sold by Azure, deployment types differ in **where prompts and responses can be processed** and in capacity and billing. Data at rest and processing location are distinct. Review the current [deployment types](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types) and [data privacy documentation](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy) for the actual model and feature.

| Processing scope | General behavior | Considerations |
|---|---|---|
| Global | Prompts and responses may be processed in any geography where the relevant model is deployed. | Review cross-geography processing requirements. |
| Regional | For deployments that are neither Global nor Data Zone, processing occurs within the customer-specified geography and can occur between regions in that geography for operational purposes. | Do not assume all processing is confined to the resource's single Azure region. |
| Data Zone | Prompts and responses may be processed within the applicable Microsoft-defined data zone, such as the US or EU. | The resource's location determines the applicable zone; a data zone is not the same as an Azure availability zone. |

For Global and Data Zone deployments, Microsoft says stored data at rest, including applicable abuse-monitoring data, remains in the customer-designated geography. Separate features, connected services, applications, and preview terms may have different data-handling behavior.

## Global deployment

Global processing provides access to broader infrastructure where supported, but does not promise the nearest region, unlimited scale, automatic failover, the lowest latency, or universal regulatory suitability.

## Standard deployment

Standard is a usage-based capacity option; the processing scope depends on whether the deployment is Regional, Global, or Data Zone. Check model availability and quota. Pricing and latency vary by workload and deployment.

## Data Zone deployment

Data Zone controls the permitted processing area for supported models, not a single Azure region or a guarantee of legal compliance. Evaluate your organization's data residency, privacy, and regulatory requirements against the applicable terms.

Standard, Provisioned, and Batch options have different capacity, billing, and latency characteristics. Provisioned deployments allocate PTUs; reservations are billing discounts and do not guarantee capacity. Batch is asynchronous with a target turnaround, not a guaranteed completion time. See [PTU billing](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput-billing), [batch guidance](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/batch), and [pricing](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/).

## How to view deployment options for a model

Check the current [model and region availability](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability), then inspect the available deployment types and quota in the Foundry deployment experience. Verify contractual requirements, location, capacity, price, and performance before deploying.
