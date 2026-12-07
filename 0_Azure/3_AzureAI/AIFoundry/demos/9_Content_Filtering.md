# Content Filtering & Guardrails - Overview

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-12-06

Microsoft Foundry offers guardrails and controls to help detect and manage
content risks. Available protections, defaults, and configuration options vary
by model, deployment, agent, and feature. Guardrails reduce risk but do not
guarantee that every harmful or inaccurate response is prevented.

## What Default guardrails means?

Foundry uses Azure AI Content Safety classifiers for supported risks, including
harmful content categories such as hate, sexual content, violence, and self-harm.
Applicable controls can evaluate inputs and outputs, depending on the
configuration. Review the
[guardrails and controls overview](https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview)
and [default safety policies](https://learn.microsoft.com/en-us/azure/foundry/guardrails/default-safety-policies)
for the model and experience you use.

## Custom Filters

Depending on eligibility and the selected experience, administrators can
configure supported controls and blocking levels, including additional
detectors. Some modifications require approval. Check Microsoft documentation
for supported models, inputs, outputs, and tool interactions rather than
assuming every control applies everywhere.

Test controls with representative prompts and evaluate false positives and
misses. Keep human oversight, least privilege, secure tool access, and
application-level validation in place.

## Data privacy

Review the privacy terms for the specific model, hosting option, and connected
tools. For models sold by Azure, see
[data, privacy, and security](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy);
other providers and integrations can have different terms and processing
boundaries. Do not assume one privacy statement covers every agent and tool.


<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
