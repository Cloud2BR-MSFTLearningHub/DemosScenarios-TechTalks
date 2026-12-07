# Azure OpenAI: Model Deployment Overview

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Microsoft Foundry makes models available for application inference through several
deployment options. The available options, regions, terms, and capabilities depend
on the selected model and provider. See the [deployment overview](https://learn.microsoft.com/en-us/azure/foundry/concepts/deployments-overview).

<a id="overview"></a>
## Deployment options

| Option | Planning consideration |
| --- | --- |
| Serverless API | Includes supported standard, provisioned, and batch deployment types. Check the model's processing geography, quota, and billing. |
| Managed compute | Uses dedicated managed compute for supported open-source, partner, and custom models; review compute and storage costs. |
| Foundry Local on Azure Local | A preview option for eligible models on customer-operated infrastructure; check prerequisites and preview terms. |

Some supported models also offer instant access in preview without creating a
deployment. These options are not interchangeable, and an application or flow
that calls a model is not itself a model deployment.

<a id="how-to"></a>
## Deploy and test

1. Select the model and version using the current catalog and verify region,
   deployment-type support, retirement date, licensing, and pricing.
2. Select or create the required Foundry resource or project. Follow the
   [deployment instructions](https://learn.microsoft.com/en-us/azure/foundry/concepts/deployments-overview)
   for that model and choose a suitable deployment type and name.
3. Configure identity, access, networking, data-processing geography, quotas,
   content filtering, and budget controls for your organization.
4. Test with representative non-sensitive requests, including throttling and
   error handling. Validate outputs and monitor latency, usage, and cost.
5. Apply change control and a tested rollback before production rollout.

<a id="example-api-call"></a>
## Call a deployed model

Use the current [chat completions guidance](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/chatgpt)
or the appropriate API for your selected model. Use the deployment name where
required, configure the correct endpoint, and prefer Microsoft Entra
authentication where supported. Do not hard-code credentials or assume every
model supports the same API parameters.

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
