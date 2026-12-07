# How to change LLM in Copilot Studio - Overview

Costa Rica

[![GitHub](https://badgen.net/badge/icon/github?icon=github&label)](https://github.com)
[![GitHub](https://img.shields.io/badge/--181717?logo=github&logoColor=ffffff)](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-12-06

----------

## Check availability and controls

The available models depend on the agent's harness, environment, region, release
status, and administrator settings. A model may require data processing outside
your region or approval for an external provider. Check the current Microsoft
documentation before selecting a model:

- [Standard harness model selection and availability](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-select-agent-model)
- [Microsoft Copilot harness model selection](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-select-agent-model)
- [Preview and experimental model controls](https://learn.microsoft.com/en-us/power-platform/admin/preview-experimental-ai-models-rule)
- [Copilot Studio release notes](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new)

Ask your administrator to review environment settings and data residency before
enabling preview, experimental, or external models. Microsoft advises against
using preview or experimental models in production; testing and usage can incur
charges. Do not assume a particular model will appear in every environment.

## Choose a model

1. Open the agent in Copilot Studio and identify which harness it uses.
2. For the standard harness, open **Overview** and select the primary model in
   the **Model** section. For the Microsoft Copilot harness, open **Build**,
   select the **Model** list in the components panel, choose a model, and save.
3. Check the model's availability, release status, data handling, cost, and
   retirement information. Test responses and connected actions before applying
   your organization's normal publishing and change-control process.

An earlier recording of the experience is available below; its interface may
not match the current product:

https://github.com/user-attachments/assets/809654cc-0278-4df5-8b19-486a51c54f46

## Release preferences

Power Platform environment settings and Microsoft 365 release preferences are
separate controls. Microsoft 365 **Targeted release** is being retired in January
2027; as of November 2026, commercial tenants cannot enroll additional users or
tenants. Review Microsoft's [modern change management guidance](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/plan-for-change-management)
for Standard, Deferred, and Frontier availability, including government-cloud
limitations. Changing a Microsoft 365 release preference does not by itself
guarantee that a Copilot Studio model is available.


<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
