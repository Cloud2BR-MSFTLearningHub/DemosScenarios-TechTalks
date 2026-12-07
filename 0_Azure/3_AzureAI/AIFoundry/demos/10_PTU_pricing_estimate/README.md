# Provisioned throughput pricing estimate

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Provisioned throughput units (PTUs) measure dedicated model processing capacity. The capacity needed depends on the model, workload, prompt and response sizes, caching, and concurrency; there is no universal tokens-per-minute conversion.

## How to estimate?

1. Measure representative request rates, input and output token distributions, concurrency, and latency requirements.
2. Use the current [provisioned throughput sizing guidance](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/provisioned-throughput-sizing) and capacity calculator for the actual model and workload. Account for deployment minimums and supported increments.
3. Use current [pricing](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/) and the [Azure Pricing Calculator](https://azure.microsoft.com/en-us/pricing/calculator/) to estimate deployed PTU hours and any eligible reservation.
4. Load-test a deployment with representative traffic; monitor utilization, throttling, and latency, then adjust sizing.

## Rough estimate?

For initial workload characterization, calculate input tokens per minute and output tokens per minute separately from calls per minute and typical token counts. These figures are inputs to sizing, **not** a direct PTU conversion. Model-specific processing rates and output weighting can change. If the model is unavailable in the calculator, consult current Microsoft guidance rather than substituting another model's fixed rate.

Quota does not guarantee deployable capacity. An Azure Reservation discounts eligible provisioned usage; it does not reserve service capacity. Microsoft recommends deploying first and then purchasing an appropriately matched reservation. See [PTU billing and reservation guidance](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput-billing).

## Provisioned capacity calculator

Use the calculator in the Foundry deployment experience to model the actual workload, including concurrent workloads when applicable. Treat estimates and historical screenshots as planning aids, not guarantees of price, capacity, or latency.
