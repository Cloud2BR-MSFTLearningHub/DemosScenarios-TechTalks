# Microsft Purview Enterprise - Overview
> **Data governance transition:** Microsoft is retiring Purview Unified Catalog and classic Purview data governance capabilities. New Purview data governance accounts can no longer be created; existing capabilities remain in maintenance mode through November 12, 2027. Microsoft is consolidating data governance in Fabric. Evaluate your requirements and [Microsoft's transition guidance](https://aka.ms/DG-Deprecation); do not assume feature-for-feature equivalence. This notice does **not** retire Microsoft Purview data security or compliance capabilities.


Costa Rica

[![GitHub](https://badgen.net/badge/icon/github?icon=github&label)](https://github.com)
[![GitHub](https://img.shields.io/badge/--181717?logo=github&logoColor=ffffff)](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-12-06

----------

## Free vs Enterprise

The historical **free** and **enterprise** labels describe Microsoft Purview
**data governance**, not all Microsoft Purview security and compliance products.
The [free governance version](https://learn.microsoft.com/en-us/purview/data-governance-free-version)
was documented as a preview with catalog browsing and a limit of 1,000 annotated
assets. Enterprise governance offered additional capabilities such as automated
scanning and collection-level controls. Availability, source support, and billing
depend on the account and service; consult the official comparison and the
retirement notice above rather than treating this as a new deployment choice.

## Overview

Purview data governance historically helped customers discover and describe data.
Microsoft is moving its data governance direction to Fabric. Purview data security
and compliance remain separate product areas; their licensing and features are
not determined solely by the old governance free-versus-enterprise comparison.
See [Microsoft Purview](https://learn.microsoft.com/en-us/purview/purview) and
[Microsoft's governance transition announcement](https://aka.ms/DG-Deprecation).

## Microsoft Purview Pricing Model

Existing governance customers should distinguish
[Unified Catalog billing](https://learn.microsoft.com/en-us/purview/data-governance-billing)
from [classic Data Map pricing](https://learn.microsoft.com/en-us/purview/data-gov-classic-pricing-data-map).
Meters and free allowances vary by billing model and usage. Security and
compliance capabilities have their own licensing and possible usage charges.
Use [Microsoft Purview pricing](https://azure.microsoft.com/en-us/pricing/details/purview/)
and your agreement for current terms; the former governance tiers do not
automatically include every DLP or compliance capability.

## How Microsoft Purview can be used

| Business goal | Planning consideration |
| --- | --- |
| Discover and document data | Confirm supported sources, catalog capabilities, and the transition path to Fabric. |
| Protect sensitive information | Evaluate Purview classification, information protection, and DLP at supported locations and with the required licenses. |
| Support compliance | Select relevant Purview compliance solutions and validate their licensing and configuration independently. |
| Analyze data | Choose an appropriate analytics service; a data catalog is not itself a data-ingestion or transformation pipeline. |

## Examples of use cases

- **Financial services:** document data ownership and lineage, then validate
  access and reporting requirements with governance and security teams.
- **Healthcare:** identify sensitive data and configure supported protection
  policies in the locations where it is stored or shared.
- **Retail:** catalog analytics assets and evaluate Fabric governance and
  downstream reporting requirements.

These are planning examples, not claims that a single license provides all
capabilities or that every source has the same connector support.

## Collect metadata information from Apache Airflow

Existing governance customers can review Microsoft's
[Airflow lineage guidance](https://learn.microsoft.com/en-us/purview/data-map-lineage-airflow)
and its prerequisites and limitations. Assess the retirement transition before
building a new integration.

