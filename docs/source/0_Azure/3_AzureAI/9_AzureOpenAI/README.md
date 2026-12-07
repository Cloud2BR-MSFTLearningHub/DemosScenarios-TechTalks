# Azure OpenAI

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Azure OpenAI models in Microsoft Foundry support generative AI scenarios such as text generation, question answering, and embeddings. Capabilities, model availability, fine-tuning support, region, and pricing vary. See the [current model documentation](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability) and [Azure OpenAI quickstart](https://learn.microsoft.com/en-us/azure/foundry/openai/quickstart) for supported APIs and authentication.

## Example of use cases

### Text generation - Azure OpenAI

Generate or summarize text and build conversational experiences. Test output quality, apply suitable guardrails, and protect any retrieved context. Follow the [quickstart](https://learn.microsoft.com/en-us/azure/foundry/openai/quickstart) using a deployed model and the current SDK; the deployment name is not necessarily the model name.

### Sentiment analysis - Azure OpenAI

A language model can classify sentiment after evaluation for the use case. [Azure AI Language sentiment analysis](https://learn.microsoft.com/en-us/azure/ai-services/language-service/sentiment-opinion-mining/overview) is a separate specialized service and API.

### Language translation - Azure OpenAI

Models can support translation tasks, subject to evaluation. [Azure Translator](https://learn.microsoft.com/en-us/azure/ai-services/translator/translator-overview) is a separate translation service with its own API and pricing.

### Content moderation - Azure OpenAI

Azure OpenAI includes configurable content safety features. For application moderation, evaluate [Azure AI Content Safety](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview) and the requirements of your scenario. Sentiment analysis is not a substitute for harmful-content classification: negative sentiment alone does not establish that content is unsafe.

### Speech recognition - Azure OpenAI

Check model and API availability for audio scenarios. [Azure AI Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-to-text) is a separate service with its own speech-to-text APIs.

## Demos and tech talks

- [Optimizing chatbot efficiency](demos/1_OptimizingChatbotEfficiency.md)
- [Model deployments](demos/2_ModelsDeploymentOverview.md)
- [Tokenization and cost analysis](demos/7_TokenizationCostAnalysis.md)
- [Private chatbot architecture](demos/6_PrivateBot/README.md)

Evaluate each design for quality, security, cost, privacy, and its applicable service terms. Azure compliance capabilities do not automatically make a customer's application compliant.
