# Building a private chatbot with Azure OpenAI

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

This guide outlines network and identity considerations for a retrieval-augmented generation (RAG) application using Azure AI Search, storage, and Azure OpenAI. It is an architecture guide, not a deployed or tested implementation.

## Overview

The application retrieves authorized content from a search index and sends relevant context to a model. Design and test each connection separately:

1. Client or application to Search and Azure OpenAI.
2. Search indexer to its data source and any enrichment or embedding dependencies.
3. Application identity and document-level access controls.

An inbound private endpoint for Search does not automatically disable public access or make Search's outbound connections private. The [Zero Trust RAG guide](../../../0_AISearch/demos/1_ZeroTrustRAG/README.md) provides further context.

### Create an Azure OpenAI resource

Create a compatible resource and deploy a model available in the chosen region. Check quota, processing location, and application requirements; see [model deployment guidance](../2_ModelsDeploymentOverview.md).

### Set up Azure AI Search

Choose a supported tier and configure authentication and network access. For private endpoints, follow the current [Search private endpoint guide](https://learn.microsoft.com/en-us/azure/search/service-create-private-endpoint). Do not rely on a private endpoint alone to block the public endpoint; explicitly configure the service's public network access and test it.

### Integrate with virtual network (VNet)

Place the application or other clients where they can reach the private endpoints, configure DNS, and provide appropriate routing. Private endpoints are network interfaces in a VNet; Azure AI Search and Azure OpenAI themselves are managed services, not VMs placed in the application subnet. Peering, VPN, or ExpressRoute can provide connectivity from other networks when correctly configured; peering is not a universal prerequisite for Search shared private links.

### Configure private endpoints for Azure AI Search

Create and approve an inbound private endpoint for the Search service and configure private DNS resolution for authorized clients. Verify the service hostname resolves to the intended private IP from each relevant network.

For private **outbound** indexer connections, separately configure supported [shared private links](https://learn.microsoft.com/en-us/azure/search/search-indexer-howto-access-private) to protected data sources or model endpoints, as applicable. Check supported target types, tier and region requirements, approvals, and identity permissions. A shared private link does not replace an inbound endpoint.

### Configure private endpoints for Azure OpenAI

Create and approve a private endpoint for the model resource where required. Configure DNS and routing for the application, and separately configure any supported Search outbound connection needed for embedding or other model calls. Consult [Foundry private networking](https://learn.microsoft.com/en-us/azure/foundry/how-to/configure-private-link).

### Set up network security groups (NSGs)

Apply network controls appropriate to the workload and enable private endpoint network policies where necessary for NSG enforcement. Verify effective routes and rules rather than assuming an NSG automatically applies to every private endpoint. See [private endpoint network policies](https://learn.microsoft.com/en-us/azure/private-link/disable-private-endpoint-network-policy).

### Create index/upload documents

Create the index and ingest documents with a suitably authorized client or indexer. A VM is one possible client for testing private connectivity, not a universal requirement. If an indexer accesses a protected source, configure its outbound connectivity and managed identity separately. Enforce the application's document-level authorization and validate that one user cannot retrieve another user's restricted content.

### Configure and deploy AI model

Use the current [deployment guide](../2_ModelsDeploymentOverview.md) and build the retrieval and model calls using supported APIs. Azure OpenAI On Your Data retired on October 14, 2026; see Microsoft's [migration guidance](https://learn.microsoft.com/en-us/azure/foundry-classic/openai/concepts/use-your-data) instead of relying on its former playground workflow.

Prefer Microsoft Entra ID and least-privilege roles where supported. Test private DNS and authorized access from the application network, verify public access is blocked when required, and test the indexer's source and model connections independently. Monitor errors, quota, and cost without logging sensitive prompts or documents unnecessarily.

The [historical architecture diagram](docs/README.md) is illustrative and must be revalidated against your current design.
