# Scaling Beyond Azure AI Search Index Limits - Overview

Costa Rica

[![GitHub](https://badgen.net/badge/icon/github?icon=github&label)](https://github.com)
[![GitHub](https://img.shields.io/badge/--181717?logo=github&logoColor=ffffff)](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-01-29

----------

> [!TIP]
> Imagine a huge library filled with millions of books (your raw data in storage).
> - Without a catalog, a human would have to `walk through every hall and open every book to find what they need, it's slow and exhausting.`
> - The catalog card is the index: `it summarizes the bookâ€™s title, author, subject, and keywords.`
> - With that index, `you can jump straight to the right shelf and book in seconds.`
> - Azure AI Search works like that catalog system: `it builds indexes for your files, so queries donâ€™t have to scan every document.`

<details>
<summary><b> List of References </b> (Click to expand)</summary>

- [Azure AI Search pricing](https://azure.microsoft.com/en-us/pricing/details/search/?msockid=38ec3806873362243e122ce086486339#pricing)
- [Service limits in Azure AI Search](https://learn.microsoft.com/en-us/azure/search/search-limits-quotas-capacity)
- [Design patterns for multitenant SaaS applications and Azure AI Search](https://learn.microsoft.com/en-us/azure/search/search-modeling-multitenant-saas-applications)
- [Create a hybrid query in Azure AI Search](https://docs.azure.cn/en-us/search/hybrid-search-how-to-query?tabs=portal)
- [Hybrid search using vectors and full text in Azure AI Search](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview)
- [AI enrichment in Azure AI Search](https://learn.microsoft.com/en-us/azure/search/cognitive-search-concept-intro)

    <img width="1314" height="470" alt="image" src="https://github.com/user-attachments/assets/c5191f11-af7b-42ab-a641-ec18c9e5dea4" />

- [Azure AI Search: Outperforming vector search with hybrid retrieval and reranking](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/azure-ai-search-outperforming-vector-search-with-hybrid-retrieval-and-reranking/3929167)
- [Index projections in Azure AI Search](https://docs.azure.cn/en-us/search/index-projections-concept-intro?tabs=kstore-rest)
- [Monitor Azure AI Search](https://learn.microsoft.com/en-us/azure/search/monitor-azure-cognitive-search)
- [Foundry IQ: boost response relevance by 36% with agentic retrieval](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-boost-response-relevance-by-36-with-agentic-retrieval/4470720)
- [Foundry IQ: Unlocking ubiquitous knowledge for agents](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-unlocking-ubiquitous-knowledge-for-agents/4470812)
- [Azure Updates - MSFT Foundry](https://azure.microsoft.com/en-us/updates/?searchterms=foundry)
- [Chunk large documents for agentic retrieval and vector search in Azure AI Search](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents#common-chunking-techniques)
- [Chunk and vectorize by document layout or structure](https://learn.microsoft.com/en-us/azure/search/search-how-to-semantic-chunking)
- [Configure BM25 relevance scoring](https://learn.microsoft.com/en-us/azure/search/index-ranking-similarity)
- [Configure semantic ranker and return captions in search results](https://learn.microsoft.com/en-us/azure/search/semantic-how-to-configure?tabs=portal)
- [Auquan helps financial institutions save 50,000+ hours with Microsoft Azure OpenAI](https://www.microsoft.com/en/customers/story/23303-auquan-azure) - CX story
- [Montgomery County revolutionizes constituent experiences with an AI chatbot powered by Microsoft Azure OpenAI Service](https://www.microsoft.com/en/customers/story/23066-montgomery-county-azure-open-ai-service) - CX story
- [Zenya embraces Azure OpenAI Service to revolutionize healthcare with smart quality management software](https://www.microsoft.com/en/customers/story/23419-zenya-azure-open-ai-service) - CX story
- [Agentic retrieval in Azure AI Search](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview?tabs=quickstarts)

</details>


<details>
<summary><b> Table of Content </b> (Click to expand)</summary>

- [How LLMs fit in?](#how-llms-fit-in)
- [Why quotas differ?](#why-quotas-differ)
- [Scaling approaches](#scaling-approaches)
- [Examples](#examples)
- [How to integrate vector embedding](#how-to-integrate-vector-embedding)
- [Chunking Techniques](#chunking-techniques)
- [Document Format Conversion HTML vs. Markdown](#document-format-conversion-html-vs-markdown)

</details>

<img width="1400" height="539" alt="image" src="https://github.com/user-attachments/assets/5a15fdea-7057-468b-bf08-602b84afa9c9" />


> [!NOTE]
> - [BM25](https://learn.microsoft.com/en-us/azure/search/index-similarity-and-scoring) = the baseline keyword relevance algorithm. It scores documents based on term frequency and inverse document frequency. `BM25 is the foundation of traditional search in Azure AI Search.`

<img width="740" height="278" alt="image" src="https://github.com/user-attachments/assets/457fb7d2-9d9c-478c-b1cf-20bdfe25c76e" />

> - [Semantic ranker](https://learn.microsoft.com/en-us/azure/search/semantic-search-overview) reranks an initial BM25- or RRF-ranked result set using text. It can improve relevance but cannot retrieve results missing from that initial set.

<img width="710" height="399" alt="image" src="https://github.com/user-attachments/assets/7231be89-5aa0-4c63-9532-c232073a4b95" />

> - [Agentic retrieval](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview?tabs=quickstarts) = a pipeline that integrates BM25, semantic ranker, and LLM reasoning to handle complex, multi-part queries and produce grounded answers. `Agentic retrieval is a system that uses those tools, orchestrated by LLMs, to make search conversational and intelligent.`

<img width="800" alt="image" src="https://github.com/user-attachments/assets/d1225f14-bc34-4f5c-b0f2-b8702bd77aca" />

<img width="800" alt="image" src="https://github.com/user-attachments/assets/8d9f4d6f-e067-440d-97b9-d4a529fbbdcb" />

> Azure AI Search is a cloud search service that `lets you add powerful search capabilities to applications. Instead of just storing data`, it provides:
> - Indexing: You define indexes `(like a database schema) that organize documents for fast retrieval.`
> - Search queries: `Fullâ€‘text search, filters, facets, and ranking` across structured and unstructured data.
> - AI enrichment: You can `attach skills (like OCR, entity recognition, or language detection) to enrich raw content during indexing.`
> - Scalability by tiers: Different pricing tiers (Free, Basic, Standard S1â€“S3, S3 HD) `set hard limits on how many indexes, documents, and storage you can use.` For example:

## How LLMs fit in?

> Large Language Models (LLMs) e.g GPTâ€‘4 are like expert librarians:
> - They can answer complex questions, summarize, or reason about content.
> - But `even the best librarian is slow if they have to open every book one by one.`
> - With AI Search indexes, the librarian `gets a catalog shortcut`, they know exactly which books to pull before answering.

## Why quotas differ?

- Search index limits vary by tier and configuration. Check the current [service limits](https://learn.microsoft.com/en-us/azure/search/search-limits-quotas-capacity); S3 HD limits are per partition as well as per service.
- Model quotas govern deployment throughput or capacity. An increase can be requested, but approval and physical capacity are not guaranteed.

    | **Service** | **Limit Type** | **Why Itâ€™s Fixed or Flexible** |
    |-------------|----------------|--------------------------------|
    | **Azure AI Search** | **Index limits** | Limits depend on the tier and configuration; check current service limits. More indexes do not guarantee performance. |
    | **Azure OpenAI (LLMs)** | **Quota limits** | Quota depends on model, deployment type, region, and subscription. An increase does not guarantee available deployment capacity. |

    > E.g:

    <img width="1903" height="468" alt="image" src="https://github.com/user-attachments/assets/39908577-2f8d-4b14-a2f5-68c5e29af527" />

## Scaling approaches

> [!NOTE]
> When to use it?
> - Multiâ€‘Tenant Indexes (Most Used) â†’ Use when you have many small tenants and want scalability with logical isolation.
> - Domainâ€‘Based Indexing (Common) â†’ Use when documents share structure (contracts, invoices, catalogs).
> - Metadata Enrichment (Widely Complementary) â†’ Always use when retrieval accuracy matters.
> - Partitions / Replicas Tuning (Standard Practice) â†’ Use when queries are slow or incomplete due to load.
> - Multiâ€‘Agent Orchestration (Emerging) â†’ Use when queries span multiple domains or need reasoning.
> - Hybrid Model (Growing) â†’ Use when some tenants require strict isolation and others donâ€™t.
> - Multiple S3 HD Services (Less Common) â†’ Use only when compliance mandates hard isolation or you exceed index limits.

| Approach | Typical Service / Index Count | Agent Strategy | Isolation Level | Technical Notes |
|----------|-------------------------------|----------------|-----------------|-----------------|
| **Multiâ€‘Tenant Indexes** | 1â€“4 shared indexes by domain (e.g., invoices, contracts, catalogs) in a single S2/S3 service | Router agent + 3â€“4 SME agents (per domain) | Logical isolation via `tenantId` filters | Most common SaaS design. Schema must include `tenantId`, `docType`, metadata. Requires strict RBAC and query filter enforcement. Scales easily without hitting index limits. |
| **Domainâ€‘Based Indexing** | 3â€“6 indexes across domains in one S3 service | 1 agent per domain; optional router agent | Logical isolation via filters | Organizes data by type, simplifies schema. Often combined with multiâ€‘tenant design. Supports federated queries across domains. |
| **Metadata Enrichment** | Same service/index count; focus on enrichment pipeline | Enrichment agent + SMEs | Logical isolation via metadata filters | Adds OCR, entity extraction, embeddings, canonical IDs. Fixes â€œmissing infoâ€ issues. Enables hybrid keyword + vector search. Almost always paired with other approaches. |
| **Partitions / Replicas Tuning** | Same service; scale partitions (storage) and replicas (QPS). Typical: 2â€“4 replicas, 2 partitions | No change | Same as base design | Improves performance and query completeness. Doesnâ€™t increase index count. Used routinely once query load grows. |
| **Multiâ€‘Agent Orchestration** | Depends on index design; typically 1 router agent + 3â€“6 SME agents | Router agent + SMEs (invoices, contracts, compliance, catalogs) | Depends on independently enforced authorization | A router may select an agent, but model or agent behavior alone is not a security boundary. Enforce tenant authorization in trusted application and retrieval layers. |
| **Hybrid Model** | Example: 1 S3 HD service for ~50 large tenants (dedicated indexes) + 1 S3 service with 3 shared indexes for ~1,450 smaller tenants | Router agent + SME agents | Mixed: strong isolation for top tenants, logical for long tail | Balances compliance with scalability. Requires routing logic to decide â€œdedicated vs shared.â€ Increasingly popular in B2B SaaS. |
| **Multiple S3 HD Services** | Depends on partition, service, and workload limits | Optional router | Depends on the service and access design | Consider for capacity or isolation needs. Check current limits, indexing and private-network support; multiple services increase operational overhead. |

## Examples

| Scenario | Root Cause | Fix |
|----------|------------|-----|
| **Multiple Plans in One Document** | Chunking ignores plan boundaries | Split by plan boundaries + tag `planType` |
| **Different Documents with Shared Language** | Semantic similarity across reused text | Tag `planId` + emphasize numeric fields |


<details>
<summary><b> Multiple Plans Within a Single Document </b> (Click to expand)</summary>

> **Goal**: Return relevant chunks for the authorized plan. Validate filter enforcement and retrieval quality; results are not guaranteed.

> Problem:
> - One document contains multiple plan variations (PPO, HDHP, POS).
> - AI Search chunks the document into passages.
> - Embeddings see semantic similarity across all plan sections.
> - Queries for one plan may return chunks from other plan sections.

> Root Cause:
> - Chunking ignores plan boundaries.
> - Retrieval doesnâ€™t know which plan the member is enrolled in.

> **Solution Strategy**:
> 1. **Chunking by Plan Boundaries**
>    - Split documents at the plan level, not just fixed length.
>    - Each chunk = one plan variation.
> 2. **Metadata Enrichment**
>    - Tag each chunk with `planType` (PPO, HDHP, POS).
>    - Add `planId` or enrollment ID if available.
> 3. **Hybrid Retrieval (BM25 + Semantic)**
>    - Apply an authorized OData filter on `planType` or enrollment ID; BM25 scores text matches.
>    - Semantic search reranks within the correct plan subset.
> 4. **Agent Enforcement (Optional)**: SME agent for â€œplan retrievalâ€ ensures queries only hit the enrolled plan.

</details>


```mermaid
flowchart LR
    A[Chunk by plan boundaries] --> B[Add planType / planId metadata] --> C[Apply authorized plan filter] --> D[Semantic rerank within filtered results] --> E[Optional SME agent]
```

<details>
<summary><b> Different Documents for Different Plans That Share Standardized Language </b> (Click to expand)</summary>

> **Goal**: Retrieve relevant authorized plan documents even when language is similar. Validate results and access controls.

> **Problem**:
> - Each plan has its own document.
> - Carriers reuse standardized language across all plan versions.
> - Embeddings retrieve the wrong planâ€™s document because text is semantically similar, even though numeric values differ.

> **Root Cause**:
> - Semantic similarity dominates; numeric differences (deductibles, copays) arenâ€™t emphasized.
> - Retrieval doesnâ€™t anchor on plan identifiers or numeric values.

> **Solution Strategy**:
> 1. **Metadata Enrichment**
>    - Add `planId`, `effectiveDate`, `coverageLevel` to each document.
>    - Index numeric values (deductibles, copays) as structured fields.
> 2. **Hybrid Retrieval (BM25 + Semantic)**
>    - Use structured filters for plan identifiers and numeric values; BM25 scores text matches.
>    - Semantic search reranks for contextual similarity.
> 3. **Agent Enforcement (Optional)**: SME agent for â€œplan comparisonâ€ ensures queries include numeric filters.

</details>

```mermaid
flowchart LR
    A[Add planId + numeric metadata] --> B[Index numeric values as structured fields] --> C[Apply authorized structured filters] --> D[Semantic rerank for context] --> E[Optional SME agent]
```

## How to integrate vector embedding

<img width="1084" height="651" alt="image" src="https://github.com/user-attachments/assets/9d3f4479-3bc3-4f02-a7c2-1aba628d475c" />

From [Integrated vector embedding in Azure AI Search](https://learn.microsoft.com/en-us/azure/search/vector-search-integrated-vectorization#component-diagram)


## Chunking Techniques
>  Document chunking should balance token limits, semantic coherence, and retrieval accuracy. `The goal is to split large documents into manageable pieces that are small enough for embeddings and LLMs, but still meaningful enough to preserve context.`

> [!TIP]
> - **Chunk size**: Recommended ~512 tokens (~2,000 characters).
> - **Overlap**: ~25% (~128 tokens) to preserve context.
> - **Choice depends on document type**: Narrative vs structured vs conversational.

>  Why It Matters?
- Prevents exceeding embedding/LLM limits.
- Improves **retrieval precision** (finding the right chunk).
- Enhances **answer grounding** with citations.
- Enables **agentic retrieval** pipelines to work effectively with multi-query decomposition.

| **Technique** | **How it Works** | **Pros** | **Cons** | **Best Use Cases** |
|---------------|------------------|----------|----------|--------------------|
| **Fixed-size chunks** | Splits text into blocks of a set length (e.g., 512 tokens or 2,000 characters). Often includes overlap (10â€“25%). | Simple, predictable, easy to implement. | May break sentences or context mid-way. | Large narrative documents, technical manuals. |
| **Variable-sized chunks** | Breaks text based on natural boundaries like sentences, paragraphs, or headings. | Preserves readability and logical flow. | Chunk sizes can vary widely, affecting retrieval consistency. | Articles, structured documents, Markdown/HTML files. |
| **Semantic chunks** | Uses NLP or AI to split text into meaningful units that preserve semantic relationships. | High-quality context preservation, better search relevance. | More complex, requires AI processing. | Conversational text, FAQs, knowledge bases. |
| **Custom combinations** | Mixes fixed and variable approaches, e.g., adding titles or metadata to chunks. | Flexible, balances context and efficiency. | Requires tuning and experimentation. | Enterprise apps needing both precision and recall. |
| **Document parsing** | Indexers parse large files (Markdown, JSON, PDFs) into smaller search documents. | Automated, efficient for structured files. | Less control over chunk boundaries. | Technical documents, structured datasets. |

## Document Format Conversion HTML vs. Markdown

`Efficacy of converting documents to markdown format for LLM processing`

> When the conversion preserves the original meaning and structure, Markdown is usually the preferred format.
> - Markdown is generally the better choice for LLM processing as long as the conversion quality is good. Markdown keeps the structure clean and lightweight, which helps models interpret headings, lists, tables, and emphasis without the noise of HTML tags. It also reduces the risk of formatting artifacts that can confuse the model.
> - HTML can still work, but it often introduces extra markup, inline styles, or boilerplate that doesnâ€™t add semantic value. That extra clutter can make the input harder for an LLM to parse and may even distort the documentâ€™s logical structure.

E.g [Chunk and vectorize by document layout or structure](https://learn.microsoft.com/en-us/azure/search/search-how-to-semantic-chunking)


<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
