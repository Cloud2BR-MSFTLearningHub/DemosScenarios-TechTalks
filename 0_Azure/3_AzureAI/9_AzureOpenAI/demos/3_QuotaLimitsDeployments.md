# Azure OpenAI: Deployment Quotas and Limits

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Quota and service limits vary by subscription, region, model, version, deployment
type, and workload. Use Microsoft's current [quotas and limits](https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits)
and your subscription's quota view rather than a static table of model limits.

<a id="quota-limits-by-deployment-method"></a>
## Standard deployment quota

For Azure OpenAI, quota is assigned per subscription, region, model, and
deployment type. Allocate the available tokens-per-minute (TPM) quota across
deployments in that pool. Requests-per-minute (RPM) limits also apply, and the
RPM-to-TPM ratio varies by model. See [manage quota](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota).

Measure representative request rates and input/output sizes, and handle 429
responses using appropriate backoff. Quota is not a guarantee of application
latency or a substitute for testing.

<a id="ptus-and-tpm-relationship"></a>
<a id="provisioned-capacity-calculator"></a>
## Provisioned throughput

Provisioned throughput units (PTUs) measure dedicated model-processing capacity.
There is no universal raw-TPM-per-PTU conversion: input and output token costs
and other sizing factors vary by model and request shape. Use the
[sizing guidance](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/provisioned-throughput-sizing)
and capacity calculator, then benchmark representative traffic. Quota and
available capacity are distinct; quota approval alone does not guarantee a
deployment can be created.

<a id="how-to-increase-your-quota-in-azure-openai"></a>
<a id="key-considerations-to-ensure-optimal-performance-security-and-cost-efficiency"></a>
## Operational checks

- For the request process, see [Increase Azure OpenAI quota](5_Quota_Increase.md).
- Review model availability, retirement, regional processing, and deployment type.
- Track usage, throttling, latency, cost, and quota headroom.
- Secure identities and endpoints, and avoid logging sensitive prompts or responses unnecessarily.
- Validate the current API's limits; not every request limit is adjustable through a quota increase.
- Review [model retirement schedules](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule)
  before relying on a version. Azure OpenAI On Your Data is retired; see its
  [migration guidance](https://learn.microsoft.com/en-us/azure/foundry-classic/openai/concepts/use-your-data).

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
