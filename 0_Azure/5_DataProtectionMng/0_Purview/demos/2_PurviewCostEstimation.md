# Azure Purview Cost Estimation - Overview
> **Data governance transition:** Microsoft is retiring Purview Unified Catalog and classic Purview data governance capabilities. New Purview data governance accounts can no longer be created; existing capabilities remain in maintenance mode through November 12, 2027. Microsoft is consolidating data governance in Fabric. Evaluate your requirements and [Microsoft's transition guidance](https://aka.ms/DG-Deprecation); do not assume feature-for-feature equivalence. This notice does **not** retire Microsoft Purview data security or compliance capabilities.


Costa Rica

[![GitHub](https://badgen.net/badge/icon/github?icon=github&label)](https://github.com)
[![GitHub](https://img.shields.io/badge/--181717?logo=github&logoColor=ffffff)](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-12-06

----------

## Overview

For existing customers, the relevant meters depend on whether the account uses
the classic governance experience or Unified Catalog billing. The
[classic Data Map pricing guidance](https://learn.microsoft.com/en-us/purview/data-gov-classic-pricing-data-map)
describes capacity, scanning and classification, and optional advanced resource
sets. The [Unified Catalog billing guidance](https://learn.microsoft.com/en-us/purview/data-governance-billing)
describes governed-asset and data-health processing meters, including conditions
under which Data Map scanning has no charge.

Data Map capacity is driven by metadata storage and operations throughput;
advanced resource sets are an optional processing feature, not the storage meter.
Network, integration runtime, source-system, and other associated costs may also
apply. Data security and compliance licensing is separate from these governance
meters.

## Average Example Calculation

For a planning estimate, identify the billing model first. For classic Data Map,
estimate capacity-unit hours, applicable scan compute, and optional advanced
resource-set processing separately. For Unified Catalog, estimate the eligible
governed assets and processing units according to Microsoft's billing rules.
Add any applicable supporting infrastructure and network costs.

Use current regional rates and measured usage; do not assume a fixed number of
vCores per scan or a universal per-asset price. Validate the estimate with actual
usage and the relevant agreement.

## Average Scan Frequency for Different Use Cases

Choose scan frequency based on source changes, freshness requirements, supported
incremental scanning, and cost. Start with a limited scope, measure the results,
and avoid duplicate scans. Some connectors and capabilities have different
limitations; see the [source capability matrix](https://learn.microsoft.com/en-us/purview/data-map-data-sources).

## Cost Estimation for Different Metadata Volumes

Estimate metadata volume and operation throughput separately: both can affect
Data Map capacity. An asset count alone does not establish a reliable storage,
scan-duration, or monthly-cost estimate.

## How to use the Azure Pricing Calculator

1. Review the [Microsoft Purview pricing page](https://azure.microsoft.com/en-us/pricing/details/purview/)
   and select the applicable governance billing model and region.
2. Enter measured or planned usage for the relevant meters; include supporting
   resources and validate assumptions with the customer and account team.
3. Compare the estimate with observed consumption and revise it as usage changes.
   Consider the cost and functionality of the Fabric transition separately.

## Additional Considerations

The Data Governance retirement notice above applies to governance capabilities
only. Verify transition timing, contractual commitments, and security or
compliance licensing independently; do not assume feature or pricing parity.

