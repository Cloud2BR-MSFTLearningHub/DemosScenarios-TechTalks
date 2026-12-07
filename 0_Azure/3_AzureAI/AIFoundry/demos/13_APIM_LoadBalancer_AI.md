# Multi-region API gateway architecture for Microsoft Foundry

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

This conceptual design uses [Azure API Management](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts) (APIM) to present a consistent API to applications and route requests to compatible regional model deployments. It is not a validated deployment or a guarantee of availability.

```mermaid
flowchart LR
    Client[Application] --> Gateway[API Management]
    Gateway --> A[Model deployment A]
    Gateway --> B[Model deployment B]
```

## Unified gateway with APIM

Configure supported backend pools, authentication, rate limiting, circuit breakers, and retry behavior for the selected APIM tier and model APIs. See Microsoft's [APIM load-balancing example](https://techcommunity.microsoft.com/blog/fasttrackforazureblog/using-azure-api-management-circuit-breaker-and-load-balancing-with-azure-openai-/4041003).

Routing across deployments can help distribute traffic, but APIM does not create quota or guarantee capacity. Check model versions, regional quotas, capacity, API compatibility, and data-processing requirements for every backend. Avoid retrying non-idempotent operations or partially streamed responses blindly.

## Frontend layer

When appropriate, [Azure Front Door](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview) can provide an entry point and health-based routing to supported origins. Configure authentication, origin restrictions, WAF, health probes, and network access for the actual topology. Do not cache personalized or sensitive model responses without an explicit, secure cache design.

## Backend layer

APIM can route HTTP requests directly to supported model endpoints. An [Application Gateway](https://learn.microsoft.com/en-us/azure/application-gateway/overview) or [Azure Load Balancer](https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-overview) may be useful for other components in a particular topology, but neither is universally required. Load Balancer operates at layer 4 and is not a generic HTTP-aware router for Foundry endpoints.

For private connections, separately validate private endpoints, DNS, routes, outbound paths, and public network access for each service. See [Foundry private networking](https://learn.microsoft.com/en-us/azure/foundry/how-to/configure-private-link).

## Operational checks

- Test regional failover, throttling, backend health, and recovery under realistic load.
- Configure and validate per-backend quotas, retry limits, and backoff; account for requests that bypass the gateway.
- Monitor errors, latency, usage, and costs without unnecessarily logging prompts or sensitive data.
- Review regional processing and regulatory requirements before routing across regions.
- Document shared dependencies and recovery procedures; adding regions alone does not remove every single point of failure.
