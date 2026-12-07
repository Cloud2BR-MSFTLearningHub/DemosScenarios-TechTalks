# Truncation and chunking for complex documents

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

## Overview

Requests can exceed a model's input or context limits, while responses can end early because of an output limit, filtering, or another completion condition. Behavior depends on the API and model: an oversized request can be rejected rather than silently truncated. Inspect errors and the response's finish status where available.

Token counts vary with the text and model tokenizer. Complex logic does not itself confuse a tokenizer, although unusual identifiers, languages, and formatting can affect token counts. A low temperature does not guarantee deterministic or concise output.

## How to resolve truncation issues

1. **Measure and budget:** Check the deployed model's current context and output limits. Estimate tokens using the appropriate tokenizer where supported, reserve space for instructions, retrieved content, conversation history, and output, and account for API-specific overhead.
2. **Chunk carefully:** Split documents at meaningful boundaries with overlap when appropriate. Keep exceptions and conditions together, preserve source identifiers and permissions, and test retrieval quality. See [chunking guidance](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents) and [layout-based chunking](https://learn.microsoft.com/en-us/azure/search/search-how-to-semantic-chunking).
3. **Retrieve selectively:** Send only relevant, authorized passages. Index freshness and retrieval quality affect the result; RAG does not guarantee correctness.
4. **Control output:** Use the output limit supported by the selected model and API. If a response ends because of a length limit, handle it explicitly and consider a supported continuation or a smaller task. Do not silently treat an incomplete response as complete.
5. **Evaluate and monitor:** Test representative long and complex documents, compare outputs with source material, and track errors, finish reasons, token usage, latency, and cost without unnecessarily logging sensitive data.

Avoid rewriting legal, technical, or conditional text merely to save tokens unless the transformation is validated against the original. If the task requires the complete document, chunk-level processing and synthesis must preserve cross-section dependencies.

See [model availability and limits](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability) and the [Azure OpenAI quickstart](https://learn.microsoft.com/en-us/azure/foundry/openai/quickstart) for current model and API behavior.
