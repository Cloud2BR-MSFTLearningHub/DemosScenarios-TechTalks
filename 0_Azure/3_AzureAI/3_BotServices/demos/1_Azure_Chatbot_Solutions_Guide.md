# Comprehensive Guide to Azure-Based Chatbot Solutions

> **Historical integrations:** LUIS and QnA Maker are retired. The Bot Framework SDK and Emulator are archived and no longer maintained; SDK support tickets ended December 31, 2025. For current options, review Microsoft's [language migration guidance](https://learn.microsoft.com/en-us/azure/ai-services/language-service/reference/migrate) and [Bot Framework SDK guidance](https://learn.microsoft.com/en-us/azure/bot-service/bot-service-resources-links-help?view=azure-bot-service-4.0). The SDK's lifecycle does not mean all Azure Bot Service components have retired.

Costa Rica

[![GitHub](https://img.shields.io/badge/--181717?logo=github&logoColor=ffffff)](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-01-29

----------


<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Add a copilot to Azure Bot Service channels](https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-connect-bot-to-azure-bot-service-channels)
- [Copilot Studio overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio) and [Microsoft 365 Agents SDK overview](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview)
- [Choose the right chatbot solution for your use case](https://learn.microsoft.com/en-us/azure/bot-service/bot-overview?view=azure-bot-service-4.0)
- [Azure AI Health Bot helps create copilot experiences with healthcare](https://azure.microsoft.com/en-us/blog/azure-ai-health-bot-helps-create-copilot-experiences-with-healthcare-safeguards/)
- [Create Generative AI solutions with Power Virtual Agents and Azure](https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/create-generative-ai-solutions-with-power-virtual-agents-and-azure-openai-services/)
- [Introducing AI Skills in Microsoft Fabric: Now in Public Preview](https://blog.fabric.microsoft.com/en-us/blog/introducing-ai-skills-in-microsoft-fabric-now-in-public-preview/)
- [Chat your data in Microsoft Fabric with Semantic Kernel](https://blog.fabric.microsoft.com/en-us/blog/chat-your-data-in-microsoft-fabric-with-semantic-kernel?ft=All)
- [Build a serverless AI Chat with RAG using LangChain.js](https://techcommunity.microsoft.com/t5/apps-on-azure-blog/build-a-serverless-ai-chat-with-rag-using-langchain-js/ba-p/4111041)
- [Build a chatbot service to ensure safe conversations](https://techcommunity.microsoft.com/t5/educator-developer-blog/build-a-chatbot-service-to-ensure-safe-conversations-using-azure/ba-p/4143628)
- [Create Your Own Copilot Using Copilot Studio](https://techcommunity.microsoft.com/t5/educator-developer-blog/create-your-own-copilot-using-copilot-studio/ba-p/4174957)
- [Build your own Copilot with Azure AI Studio - live](https://www.youtube.com/watch?v=obfs_LEzPHo)
- [Tutorial: Build and deploy a question and answer copilot with prompt flow in Azure AI Studio](https://learn.microsoft.com/en-us/azure/ai-studio/tutorials/deploy-copilot-ai-studio)

</details>

## Copilot Studio and Azure Bot Service:

| Consideration | Copilot Studio | Azure Bot Service and custom agents |
| --- | --- | --- |
| Authoring | Low-code agent authoring, with extensibility and supported integrations. | Channel connectivity and hosting choices for custom-developed agents. |
| Implementation | Configure knowledge, tools, channels, identity, and governance for the use case. | Select a supported SDK, model, hosting, identity, and channel architecture. |
| Operations | Validate capacity, quotas, licensing, security controls, and workload needs. | Validate service limits, hosting, networking, security controls, and total cost. |

Neither option is inherently limited to small deployments or automatically more
secure or less expensive. Compare current capabilities and test the intended
workload. For code-first agents, see the [Microsoft 365 Agents SDK migration guidance](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/bf-migration-guidance).

## Azure-Based Chatbot Solutions Examples

The following inventory is **historical**, not a current product comparison or
deployment recommendation. Power Virtual Agents is now Copilot Studio; LUIS and
QnA Maker are retired, and the Bot Framework SDK is archived. The listed
accelerators and sample architectures require independent lifecycle, security,
and deployment validation. Azure AI services are not automatically Copilot
experiences, and the presence of a private endpoint alone does not establish an
end-to-end private architecture.

| **Category**               | **Solution**                              | **Description**                                                                                     | **Key Features**                                                                                       | **Uses Copilot** | **Best For**                                                                                       |
|----------------------------|-------------------------------------------|-----------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------|------------------|-----------------------------------------------------------------------------------------------------|
| **AI and Cognitive Services** | **Azure AI Services**                     | Collection of APIs for adding AI capabilities to applications.                                      | - **Language Understanding**: Use Azure Language Understanding (formerly LUIS) for natural language processing<br>- **Speech Services**: Convert speech to text and text to speech<br>- **Vision Services**: Analyze images and videos for insights | Yes              | - Adding advanced AI capabilities<br>- Natural language processing<br>- Speech and vision analysis |
|                            | **Chat with Your Data Solution Accelerator** | Combines Azure AI Search and Azure OpenAI large language models for conversational search.           | - **Natural Language Interface**: Allows users to query data using natural language<br>- **Data Ingestion**: Supports multiple file types and integrates with Azure Storage<br>- **Deployment**: Easy to deploy in your own subscription<br>- **Orchestration**: Uses Semantic Kernel, LangChain, OpenAI Functions, or Prompt Flow for orchestration | Yes              | - Conversational search<br>- Data querying using natural language<br>- Easy deployment and orchestration |
|                            | **Baseline OpenAI End-to-End Chat**       | Utilizes Azure OpenAI Service, Azure Machine Learning, Azure App Service, and Azure Key Vault.      | - **Chat UI**: Hosted on Azure App Services<br>- **Data Repositories**: Contain domain-specific information<br>- **Language Models**: Use Azure OpenAI Service for generating responses<br>- **Orchestrator**: Manages the interaction between components<br>- **Security**: Uses managed virtual networks and private endpoints for secure communication | Yes              | - End-to-end chat solutions<br>- Secure communication<br>- Advanced language models |
| **Azure Bot Services**     | **Azure Bot Service with Copilot Integration** | Combines Azure Bot Service with Copilot Studio for enhanced AI capabilities.                        | - **Copilot Integration**: Leverages Copilot Studio for generative AI capabilities<br>- **Custom Development**: Supports custom code and integrations<br>- **Channel Support**: Connects to various Azure Bot Service channels | Yes              | - Enhanced AI capabilities<br>- Custom bot development<br>- Integration with multiple channels |
| **No-Code/Low-Code Solutions** | **Power Virtual Agents**                  | Part of Microsoft Power Platform, enabling no-code chatbot development.                             | - **No-Code Development**: Build bots using a visual interface<br>- **Integration**: Seamlessly integrates with other Microsoft Power Platform tools<br>- **AI Capabilities**: Leverages underlying AI technologies without requiring deep technical knowledge | No               | - No-code development<br>- Quick setup and deployment<br>- Integration with Microsoft Power Platform |
| **Azure Bot Services**     | **Bot Framework SDK**                     | Comprehensive framework for developers to build, connect, deploy, and manage intelligent bots.       | - **Development Tools**: Includes tools, templates, and related AI services<br>- **Connector Service**: Facilitates sending and receiving messages and events between bots and channels<br>- **Deployment**: Supports bot deployment and channel configuration in Azure | No               | - Custom bot development<br>- Advanced customization<br>- Integration with various channels |
|                            | **Azure Bot Service with Bot Framework Composer** | Visual authoring canvas for building bots.                                                          | - **Visual Authoring**: Drag-and-drop interface for creating conversational flows<br>- **Integration**: Integrates with Azure Language Understanding (formerly LUIS) and QnA Maker for natural language understanding<br>- **Extensibility**: Supports custom code and integrations with other Azure services | No               | - Visual bot development<br>- Integration with AI services<br>- Extensible with custom code |
| **Industry-Specific Solutions** | **Health Bot**                            | Cloud platform for healthcare organizations to build and deploy compliant, AI-powered health bots.  | - **Compliance**: Meets healthcare industry standards and regulations<br>- **Personalization**: Provides intelligent and personalized access to health-related information<br>- **Integration**: Can integrate with existing healthcare systems and workflows | No               | - Healthcare-specific solutions<br>- Compliance with industry standards<br>- Personalized health information |
| **Workflow Automation**    | **Azure Logic Apps**                      | Cloud service for automating and orchestrating tasks and workflows.                                 | - **Workflow Automation**: Automate workflows between your chatbot and other services<br>- **Integration**: Connects with over 200 Azure and third-party services<br>- **Scalability**: Scales to handle large volumes of requests | No               | - Workflow automation<br>- Integration with multiple services<br>- Handling large volumes of requests |

## Recommended Trainings 

- [Develop your own custom copilots with Azure AI Studio](https://learn.microsoft.com/en-us/training/paths/create-custom-copilots-ai-studio/)

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->