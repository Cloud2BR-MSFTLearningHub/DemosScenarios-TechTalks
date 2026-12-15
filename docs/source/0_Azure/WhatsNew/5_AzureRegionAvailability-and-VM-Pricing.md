# Azure Regional Availability and Windows VM Pricing

Atlanta, USA

[![GitHub](https://badgen.net/badge/icon/github?icon=github&label)](https://github.com) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-01-29

----------

<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Product Availability by Region](https://azure.microsoft.com/en-us/explore/global-infrastructure/products-by-region/table)
- [Windows Virtual Machines Pricing](https://azure.microsoft.com/en-us/pricing/details/virtual-machines/windows/)
- [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/?service=virtual-machines)
- [Azure Regions and Geographies](https://learn.microsoft.com/en-us/azure/reliability/regions-overview)
- [Azure Virtual Machine Sizes](https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/overview)
- [Request a quota increase in the Azure portal](https://learn.microsoft.com/en-us/azure/quotas/quickstart-increase-quota-portal)

</details>

**Purpose:** Show how to use the Azure Product Availability by Region table and the Windows Virtual Machines pricing page together to choose a region, validate service availability, and estimate a Windows VM solution.

## Use the two tools for different decisions

| Tool | Use it to answer |
|---|---|
| **Product Availability by Region** | Is the Azure service or feature available in the selected geography or region, and at which status? |
| **Windows Virtual Machines Pricing** | What compute, Windows license, disk, network, backup, savings, and billing components may affect the VM cost? |
| **Azure Pricing Calculator** | Build a monthly estimate from the selected region, VM size, operating system, disks, network, support, and related services |

The availability table and the pricing page are complementary. Availability does not prove an exact SKU is available, and a price estimate does not prove that a service or quota is enabled in the intended region.

<p align="center">
  <img src="./images/azure-regional-availability-workflow.png" alt="Azure regional availability from requirement to region" width="900">
</p>

*Figure 1 — Validate availability before finalizing a region or architecture.*

## Product Availability by Region

Open **Product Availability by Region** and work from the customer requirement:

1. Select the geography.
2. Choose the region or region pair.
3. Confirm the product or service.
4. Read the availability status.

The table distinguishes products and features that are generally available, in public preview, or retiring. The page also calls out reserved access regions and early-access regions.

Use it when:

- Comparing two or more candidate regions.
- Checking whether a workload dependency is available in the same region.
- Reviewing public preview versus general availability.
- Planning in-country or regulatory region requirements.
- Considering disaster recovery across supported region pairs.
- Reviewing a migration before selecting the target.

Do not use it alone to confirm:

- VM SKU capacity
- Azure subscription quota
- Zone support
- Private endpoint support
- Data residency for every dependent service
- Current pricing
- Hardware or accelerator availability

## Windows Virtual Machines Pricing

Use the Windows Virtual Machines pricing page to understand the components that can affect a VM estimate:

- Region and VM size
- Windows license included in the VM price or Azure Hybrid Benefit eligibility
- Operating system disk
- Additional managed disks
- Public IP addresses
- Outbound bandwidth or egress
- Reservations
- Spot VMs
- Azure Dev/Test pricing
- Backups and monitoring
- Network, load balancing, firewall, and support services

The VM page describes the current options, but the Azure Pricing Calculator is usually the most practical place to assemble a monthly estimate.

<p align="center">
  <img src="./images/windows-vm-pricing-model.png" alt="Windows virtual machine pricing model" width="900">
</p>

*Figure 2 — Model the VM and the surrounding components, not only the hourly compute meter.*

## Azure Hybrid Benefit

Azure Hybrid Benefit may reduce Windows VM cost when the customer has eligible on-premises Windows Server licenses with Software Assurance or Windows Server subscriptions.

Before applying it:

- Confirm license eligibility.
- Confirm Software Assurance or subscription entitlements.
- Confirm which VMs qualify.
- Confirm Azure Hybrid Benefit does not create a duplicate or over-licensed environment.
- Revalidate savings in the pricing calculator or customer purchasing record.

Azure Hybrid Benefit changes the software-license component, not all VM and infrastructure costs.

## Region and SKU checks

After selecting a candidate region, validate:

- Required VM size and series are available.
- Availability zones are supported.
- Capacity or allocation limits are acceptable.
- Quota is available for the subscription.
- The Windows image and desired version are available.
- Managed Disk, backup, networking, and identity services are available.
- Required IP, DNS, firewall, monitoring, and recovery dependencies are available.
- Data residency and compliance requirements are met.
- Latency and recovery objectives support the region choice.

If a preferred VM SKU is unavailable, compare another size, another region, a capacity reservation, or a capacity/region support route.

## Requesting a VM quota increase

An Azure region or VM-size availability issue can be separate from a subscription quota. The Product Availability by Region table may show that a service exists, and the VM pricing page may show a size, but the subscription can still lack enough quota or support for that VM family.

Use the Azure **Quotas** service for adjustable quota requests:

### Prerequisites

- Use a paid Azure subscription.
- Use an account with Contributor access or another role that includes Contributor permissions.
- Know the target subscription, region, VM family or quota name, and required cores.
- Confirm whether the request is for compute cores, a VM family, networking, or another provider.
- Separate a quota issue from a regional SKU-capacity issue before opening the request.

### Request an adjustable quota

1. Sign in to the Azure portal.
2. Search for **Quotas** and open the **Quotas** service.
3. Select **Overview**.
4. Choose the relevant provider, such as **Compute**.
5. Open **My quotas**.
6. Filter or locate the required region and quota name.
7. Find the pencil icon or **Yes** in the adjustable column.
8. Select **Request increase** or the pencil icon.
9. Enter the requested new quota value.
10. Submit the request.
11. Review the notification and request status.

Requests that are automatically fulfilled can complete within a few minutes. The customer should verify that the new quota, region, and VM family are reflected before scaling deployments.

### Request a non-adjustable quota

If the quota has a support-request icon or **No** in the adjustable column, it is not eligible for the direct **New Quota Request** flow.

Create a support request and include:

- Subscription ID
- Region
- VM family or quota name
- Current quota
- Requested quota
- Intended VM count and cores
- Deployment date
- Business or workload justification
- Related architecture, capacity, or support case context

Do not submit the same quota request repeatedly. Track the support case and wait for a documented decision or follow-up.

### Adjust the request to the real deployment

For Windows VM cores, calculate the required cores by VM size rather than using a simple VM count:

```text
required cores = VM count × cores per selected VM size
```

Example:

```text
12 VMs × 4 cores per VM = 48 requested vCPUs
```

Use the quota family that Azure applies to the selected VM series. One VM family can represent several SKUs with different core, memory, and GPU characteristics.

### Evidence checklist

- [ ] Confirm the subscription is paid.
- [ ] Confirm the requester has Contributor or equivalent access.
- [ ] Identify the exact provider and quota name.
- [ ] Confirm the target region.
- [ ] Record current quota and requested quota.
- [ ] Convert VM count to required cores.
- [ ] Verify whether the quota is adjustable.
- [ ] Save the request submission or support case number.
- [ ] Recheck the My quotas view after approval.
- [ ] Test a small deployment before scaling.
- [ ] Document owner, approval, and review date.

## VM billing states

Pricing behavior depends on the VM state:

| State | Billing concept |
|---|---|
| **Starting** | Compute usage is billed as the VM starts |
| **Running** | Compute usage is billed |
| **Stopped** | Allocated compute may still be billed |
| **Stopped (Deallocated)** | Compute is no longer allocated and VM compute is not billed |
| **Deleted** | Compute allocation is removed |

Stop and deallocate from the Azure portal or management tools rather than assuming that a stopped VM has no compute charge.

## Decision workflow

1. Define workload, region, recovery, compliance, and latency requirements.
2. Open Product Availability by Region.
3. Confirm the required service, feature, and status.
4. Compare candidate regions and available dependencies.
5. Open the Windows VM pricing page.
6. Select region, VM size, Windows license, disks, network, and savings options.
7. Build a monthly estimate in the Azure Pricing Calculator.
8. Confirm quota and VM SKU availability in the subscription.
9. Open Azure Quotas and request an adjustable increase when required.
10. For a non-adjustable quota, open a support request with the evidence checklist.
11. Record assumptions and reprice after the architecture is finalized.

## Demonstration checklist

- [ ] Identify the customer workload and geography.
- [ ] Open Product Availability by Region.
- [ ] Confirm general availability, preview, or retiring status.
- [ ] Check reserved access or early-access restrictions.
- [ ] Compare at least two candidate regions.
- [ ] Confirm dependent Azure services and zone support.
- [ ] Open Windows Virtual Machine pricing.
- [ ] Compare VM size and region.
- [ ] Add disks, public IP, bandwidth, backup, and other components.
- [ ] Test Azure Hybrid Benefit eligibility if applicable.
- [ ] Compare Reservation, Spot, and Dev/Test choices.
- [ ] Create a pricing calculator estimate.
- [ ] Confirm subscription quota and availability.
- [ ] Submit an adjustable quota request or support case if required.
- [ ] Verify approval and recheck My quotas before deployment.

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
