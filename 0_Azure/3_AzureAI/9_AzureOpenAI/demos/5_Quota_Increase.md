# Increase Azure OpenAI Quota

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Quota is allocated by subscription, region, model, and deployment type.
Increasing quota is not automatic and does not guarantee provisioned capacity.
Review the current [quota management guidance](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota)
and [quota limits](https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits).

<a id="how-to"></a>
## Request an increase

1. Measure peak requests, token usage, throttling, model version, deployment
   type, region, and existing quota allocation.
2. Review available quota in Microsoft Foundry and redistribute unused quota
   within the same pool when appropriate. Viewing subscription quota requires
   the applicable subscription-scoped permission.
3. Follow the current Microsoft guidance for requesting an increase in the
   Foundry portal or through the linked request form. Supply the intended
   workload and requested quota; approval and timing are not guaranteed.
4. After approval, assign the additional quota to the deployment and test
   throughput and throttling with representative traffic.

<a id="additional-approaches"></a>
<a id="redeploying-the-ai-model-using-global-standard"></a>
<a id="considering-a-different-model"></a>
<a id="ptu-reservations"></a>
<a id="deploying-another-standard-in-a-different-region"></a>
## Other options

| Option | Verify before changing |
| --- | --- |
| Different deployment type or region | Model availability, processing geography, quota, pricing, and organizational data requirements. |
| Different model | Quality, safety, supported features, latency, cost, and migration behavior. |
| Provisioned throughput | Size with the [capacity calculator and guidance](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/provisioned-throughput-sizing); verify actual capacity availability before purchasing a reservation. |
| Multiple deployments | Explicit routing, per-region quota, failover behavior, cost, and data-processing requirements. |

Create and validate a replacement deployment before routing production traffic
where possible. Do not assume a quota increase, reservation, or additional
region alone provides high availability.

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
