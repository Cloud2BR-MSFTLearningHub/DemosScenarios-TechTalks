# Data retention and modified abuse monitoring for Azure OpenAI

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

This overview concerns Azure OpenAI models sold by Azure in Microsoft Foundry, not the separate OpenAI platform. Review Microsoft's [data, privacy, and security documentation](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy) for the applicable service and features.

## Understand the scope

The models are stateless: prompts and completions aren't stored in the model or used to train, retrain, or improve the base models. This does **not** mean all application data is never stored. Depending on features and configuration, uploaded files, batch jobs, Responses API state, assistant threads, stored completions, application logs, and external services may retain data.

Modified abuse monitoring concerns the abuse-monitoring data storage and human review process; it does not disable all safety filtering or eliminate every possible source of retention. Eligible managed customers can apply for modified abuse monitoring. Even with approval, automated review may still occur. See [abuse monitoring](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/abuse-monitoring).

Microsoft states that existing approvals continue for models made available before November 1, 2026. For models made available on or after that date, modified abuse monitoring will become unavailable beginning on a future date to be announced; customers will receive at least 30 days' notice before it becomes unavailable for a given model. Check the linked documentation for updates and any preview-specific terms.

## How can a customer verify if data storage for abuse monitoring is off?

After approval and configuration, inspect the resource's capabilities in the Azure portal or with Azure CLI:

```azurecli
az cognitiveservices account show --name <resource-name> --resource-group <resource-group>
```

In the capabilities list, `ContentLogging` appears with value `false` when abuse-monitoring data storage is off. Microsoft notes that the property does not appear when that storage is on. Verify the applicable resource and model; this property alone is not evidence that other feature or application storage is disabled.

## Plan for retention and compliance

- Inventory enabled stateful APIs, uploaded data, connected services, logging, and their retention and deletion settings.
- Review where requests are processed and stored for the selected Regional, Data Zone, or Global deployment.
- Confirm your organization's requirements and applicable product terms before making a zero-retention claim.

See Microsoft's [privacy documentation](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy#how-can-a-customer-verify-if-data-storage-for-abuse-monitoring-is-off) for the current verification procedure.
