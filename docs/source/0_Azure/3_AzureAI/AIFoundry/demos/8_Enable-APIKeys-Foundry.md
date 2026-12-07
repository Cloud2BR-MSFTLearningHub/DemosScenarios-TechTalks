# Authentication in Microsoft Foundry

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Prefer Microsoft Entra authentication with managed identities or service principals where supported. API key availability and local-authentication settings depend on the resource, configuration, policy, and workload; do not assume every project has the same default.

## Check local authentication

For a Foundry Tools account, inspect the account's `DisableLocalAuth` property using the [documented procedure](https://learn.microsoft.com/en-us/azure/ai-services/disable-local-auth). A value of `true` means local authentication is disabled. A failed attempt to change the property does not by itself establish the cause: review permissions, policy assignments, resource type, and error details with your administrators.

## Security considerations

- Follow organizational policy; do not re-enable API keys merely to bypass an enforced control.
- If an approved workload requires keys, use the supported resource procedure and store, rotate, and restrict credentials securely. Never put keys in source code or client-side applications.
- Microsoft notes that local-authentication changes propagate asynchronously and can take up to several hours. Verify the data-plane behavior before relying on the change.
- Configure appropriate identity roles and resource access independently of local authentication.

See [Foundry authentication and authorization](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/authentication-authorization-foundry?view=foundry-classic) and [disable local authentication](https://learn.microsoft.com/en-us/azure/ai-services/disable-local-auth) for current instructions.
