# Assistants Playground - Overview

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-12-06

> **Retired API:** Microsoft states that the Azure OpenAI Assistants API sunset
> on August 26, 2026. Its older assistants, threads, and runs workflow is
> historical and should not be used as the basis for a new solution.
> [Microsoft's migration guidance](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate)
> explains the current alternatives.

## Overview

The earlier Assistants playground demonstrated configuring instructions,
tools, files, and conversational state. For current development, evaluate
[Microsoft Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
and the Responses API for your use case. Microsoft also states that **Foundry
agents (classic)** are deprecated and retire March 31, 2027; that is a separate
retirement from the Assistants API.

### Setting Up Your First Assistant

1. Follow the [current Foundry quickstart](https://learn.microsoft.com/en-us/azure/foundry/quickstarts/get-started-code)
   to prepare a project, supported model, and agent.
2. Configure instructions and supported tools for the scenario, and establish
   the necessary identities, permissions, and approval controls.
3. Test conversations and tool calls with non-sensitive data; evaluate results
   and failure handling before production.
4. For an existing Assistants API application, use the
   [migration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate)
   to map its assistant, thread, and run workflow to the supported approach.

### Limitations and Considerations

Tool support, model availability, quotas, pricing, regions, and security
requirements vary by service and configuration. Validate them using current
Microsoft documentation; do not assume that classic functionality or historical
limits carry over unchanged. Assess data privacy and review generated outputs
before taking actions.

<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Foundry Agent Service overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
- [Migrate to the new Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate)
- [Navigate from Foundry classic](https://learn.microsoft.com/en-us/azure/foundry/how-to/navigate-from-classic)
- [Foundry classic agent quickstart and retirement notice](https://learn.microsoft.com/en-us/azure/foundry-classic/agents/quickstart)

</details>
<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
