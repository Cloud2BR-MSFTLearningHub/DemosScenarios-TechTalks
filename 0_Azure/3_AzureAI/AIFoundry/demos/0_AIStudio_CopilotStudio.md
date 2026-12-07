# Understanding Microsoft Foundry and Copilot Studio

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

## Overview

[Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry) provides Azure-based tools for developers to build, evaluate, deploy, and operate AI applications and agents. [Microsoft Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio) provides a low-code environment for building and managing agents with knowledge, actions, and supported channels.

Both platforms can support sophisticated solutions. Choose based on development skills, integration, governance, deployment, licensing, and operational needs rather than assuming either is always simpler or less expensive.

| Consideration | Microsoft Foundry | Copilot Studio |
|---|---|---|
| Authoring | Developer-focused tools, models, and APIs | Low-code agent authoring with extensibility |
| Data and tools | Connections and APIs depend on the chosen model and architecture | Knowledge sources, tools, and connectors depend on the environment and configuration |
| Operations | Azure resource, security, evaluation, and monitoring controls | Power Platform environment, governance, analytics, and channel controls |
| Pricing | Depends on models and Azure services used | Depends on licensing, usage, and connected services |

## Creating a chatbot in AI Studio (Azure)

Create a Foundry project, select and deploy a supported model, configure any required retrieval and tools, and evaluate quality and safety. Integrate with an application through supported APIs, then monitor and maintain it. Fine-tuning is optional and available only for supported models and scenarios. Start with the [Foundry overview](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry) and [Azure OpenAI quickstart](https://learn.microsoft.com/en-us/azure/foundry/openai/quickstart).

## Creating a chatbot in Copilot Studio (Microsoft Power Platform)

Create an agent, add appropriate knowledge and tools, test it with representative users and inputs, and publish to supported channels. Review authentication, permissions, environment governance, and licensing. Follow the [Copilot Studio quickstart](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-get-started).

## Copilot Studio can be integrated with these Azure services

Integration options and prerequisites vary. Consult the [Copilot Studio documentation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/) for knowledge sources and tools, and verify identity, permissions, networking, billing, and data handling for each connection. For channel publishing, see [Azure Bot Service channels](https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-connect-bot-to-azure-bot-service-channels).

The previous LUIS and Bot Framework SDK walkthroughs are historical: LUIS endpoints have retired, and Bot Framework SDK support tickets ended December 31, 2025. This does not mean all Azure Bot Service components retired. For language understanding, see [migration guidance](https://learn.microsoft.com/en-us/azure/ai-services/language-service/reference/migrate); for new SDK-based agents, evaluate the [Microsoft 365 Agents SDK](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview).
