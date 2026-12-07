# Saving and evaluating prompt settings

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

## Current guidance

Microsoft states that Prompt flow in Microsoft Foundry and Azure Machine Learning will retire on **April 20, 2027** and is no longer recommended for new development. Existing applications should migrate before retirement; see the [migration overview](https://learn.microsoft.com/en-us/azure/foundry-classic/how-to/prompt-flow-migration-overview).

To compare prompt settings in a new application:

1. Select an available model and deployment compatible with the intended API.
2. Version the prompt template and supported request parameters in application configuration. Keep secrets out of configuration committed to source control.
3. Use a representative evaluation dataset and compare variants under the same conditions. Record model version, deployment, parameters, quality, latency, and cost.
4. Evaluate safety and quality before rollout; monitor results and repeat evaluation after model or prompt changes.

Parameters such as temperature and output limits are request settings where supported, not universally configurable deployment settings. An index is optional and is needed only for workflows that retrieve external data.

For existing Prompt flow variants, see [Microsoft's variants guide](https://learn.microsoft.com/en-us/azure/machine-learning/prompt-flow/how-to-tune-prompts-using-variants?view=azureml-api-2) and the migration overview. For current API examples, see the [Azure OpenAI quickstart](https://learn.microsoft.com/en-us/azure/foundry/openai/quickstart).

<a id="gui-approach-over-azure-openai"></a>
<a id="variants-approach-over-azure-openai"></a>
<a id="create-an-azure-openai-resource"></a>
<a id="setup-your-project"></a>
<a id="indexing-your-data"></a>
<a id="deploy-a-model"></a>
<a id="configure-the-prompt-flow"></a>
<a id="add-an-llm-node"></a>
<a id="configuring-variants-in-azure-ai-studio"></a>
<a id="create-variants"></a>
<a id="configure-parameters-for-each-variant"></a>
<a id="run-and-evaluate-variants"></a>
<a id="monitor-and-adjust"></a>
<a id="example-code-snippet"></a>
