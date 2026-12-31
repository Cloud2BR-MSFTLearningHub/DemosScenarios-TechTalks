# Microsoft 365 G5 - Subscription Overview

Atlanta, USA

[GitHub](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-12-15

----------



<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Microsoft 365 Government: overview, eligibility, and purchasing](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/microsoft-365-government-how-to-buy)
- [Government Validation System](https://usgovintake.embark.microsoft.com/?ReqType=General)
- [Office 365 US Government: G1, G3, and G5 service availability](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/office-365-us-government)
- [Office 365 GCC service description](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc)
- [Office 365 GCC High and DoD service description](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc-high-and-dod)
- [Enterprise Mobility + Security for US Government](https://learn.microsoft.com/en-us/enterprise-mobility-security/solutions/ems-govt-service-description)
- [Microsoft Defender for Endpoint for US Government customers](https://learn.microsoft.com/en-us/defender-endpoint/gov)
- [Microsoft Product Terms](https://www.microsoft.com/licensing/terms/)

</details>

## What Is Microsoft 365 G5?

**Microsoft 365 G5 is a per-user government subscription that brings together productivity applications, Windows Enterprise, identity and device management, and advanced security and compliance capabilities.** It is intended for eligible US government organizations and qualifying organizations that handle government-regulated data, subject to Microsoft's eligibility validation.

Think of it as the government-oriented counterpart to Microsoft 365 E5, **not a promise of identical features or release timing**. The purchased SKU, government cloud, contract, and individual service availability determine the actual entitlements.

> **G5 is a license tier, not a cloud environment.** GCC, GCC High, and DoD describe different environments. Buying G5 does not move a GCC tenant into GCC High or DoD, and it does not automatically make an organization compliant.

## Visual Reference: The Subscription Bundle

![Microsoft 365 G5 bundle: Office 365 G5 productivity, Windows Enterprise, and Enterprise Mobility + Security, with security and compliance across the bundle.](./images/microsoft365-g5-bundle.svg)

*Conceptual illustration created for this overview, not an admin-center screenshot or a definitive SKU entitlement chart. Read the capability summary and cloud limitations below.*

| Component | What it contributes | Examples |
| --- | --- | --- |
| Office 365 G5 | Productivity, collaboration, and advanced service capabilities | Word, Excel, PowerPoint, Outlook, Exchange Online, SharePoint, OneDrive, and supported Teams services; Power BI Pro |
| Windows Enterprise | Enterprise operating-system rights and endpoint capabilities | Enterprise Windows features and advanced endpoint protection, subject to qualifying OS and licensing prerequisites |
| Enterprise Mobility + Security | Identity, access, device, and information protection | Microsoft Entra ID P2, Microsoft Intune, and supported identity and cloud-app protection capabilities |
| Advanced security and compliance across the suite | Threat detection, investigation, information protection, and governance | Supported Microsoft Defender and Microsoft Purview capabilities, with government-cloud-specific availability |

**Microsoft 365 G5 is broader than Office 365 G5.** Office 365 G5 provides the productivity-services portion; do not assume an Office 365 G5 license alone includes Windows Enterprise or the full Enterprise Mobility + Security bundle. Confirm the full Microsoft 365 G5 bill of materials with Microsoft or your licensing partner.

## What Can It Help an Organization Do?

| Area | Capability summary | Example outcome |
| --- | --- | --- |
| Productivity | Desktop, web, and mobile Office applications; business email and calendars | Employees collaborate on a report and coordinate reviews |
| Collaboration | SharePoint and OneDrive document collaboration; Teams where included and supported | A department manages shared files and meetings with controlled access |
| Identity and access | Entra ID P2 capabilities such as risk-based access and privileged identity controls, where supported | Administrators limit privileged access and respond to risky sign-ins |
| Device management | Intune management and device-compliance policies | Access to agency resources can depend on device compliance |
| Threat protection | Defender capabilities for email, endpoints, identity, and cloud apps, where supported | Security teams investigate phishing and related endpoint activity |
| Information protection and governance | Purview capabilities such as sensitivity labeling, data loss prevention, retention, Audit (Premium), and eDiscovery (Premium), where supported | Teams protect sensitive documents and investigate relevant records |
| Analytics | Power BI Pro, with government-cloud-specific availability | Licensed users publish and share reports within supported licensing boundaries |
| Voice | Phone System and Audio Conferencing rights in supported offers | An organization designs a Teams voice solution with separately validated connectivity |

These are capability categories, not a guarantee that every commercial feature is available in every government environment. Licensing users does not configure policies, onboard endpoints, or grant administrators the roles needed to operate these services.

## Visual Reference: License Tier Versus Cloud Environment

![Two independent decisions: select the G5 license tier and select an eligible GCC, GCC High, or DoD environment based on requirements.](./images/microsoft365-government-clouds.svg)

*These environments are not upgrade steps. Validate the applicable service boundary, contractual commitments, and available features before purchasing.*

| Environment | General positioning | Important distinction |
| --- | --- | --- |
| GCC | Eligible government and qualifying organizations needing government-specific commitments | Do not assume GCC provides the same contractual commitments, endpoints, or feature availability as GCC High |
| GCC High | Eligible organizations with requirements such as ITAR and certain defense-related controlled-data obligations | Eligibility alone does not determine suitability; assess the specific contract, data, and service requirements |
| DoD | Dedicated environment for the US Department of Defense | Restricted to eligible DoD entities; not a general contractor environment |

Government service descriptions describe US data-location commitments and restrictions on Microsoft personnel access to customer content. **Review each workload and environment separately**: integrations, third-party applications, support interactions, and some connected services can have different boundaries or terms.

For example, the EMS government service description states that Entra ID and Intune for GCC use the Azure commercial environment, while the corresponding GCC High and DoD offerings use Azure Government. It also identifies specific compliance limitations for the commercial Defender for Cloud Apps offering used with GCC. A government suite name does not place every component inside the same service boundary.

## G3, G5, Office 365 G5, and E5

| Offer | How to think about it |
| --- | --- |
| Microsoft 365 G3 | Government productivity, Windows, identity, and management foundation; fewer advanced capabilities than the full G5 suite |
| Microsoft 365 G5 | Broader government suite with advanced security, compliance, and analytics capabilities, subject to availability |
| Office 365 G5 | Productivity-services suite; not the complete Microsoft 365 Windows and mobility/security bundle |
| Microsoft 365 E5 | Commercial enterprise suite; not a substitute for validating government-cloud eligibility and contractual requirements |

Compare the precise full-suite and add-on SKUs rather than relying on the names alone. G5 Security or G5 Compliance add-ons are not automatically equivalent to the full Microsoft 365 G5 subscription.

## What Should Not Be Assumed Included?

- **Microsoft 365 Copilot:** do not assume a base G5 license includes the paid Microsoft 365 Copilot entitlement. Verify the current offer, prerequisites, and government-cloud availability; distinguish it from other Copilot experiences.
- **Telephone connectivity:** Phone System rights do not mean telephone numbers, PSTN calling plans, carriers, or all calling charges are included. GCC High and DoD have specific Direct Routing considerations.
- **All Power Platform capabilities:** included Microsoft 365 use rights do not automatically include premium connectors, full standalone Power Apps/Power Automate licensing, or all Dataverse capacity.
- **Every related Microsoft product:** do not assume Project, Visio desktop, Teams Premium, Power BI capacity, Azure consumption, or every new security/compliance feature is covered.
- **Every Windows device:** Windows Enterprise subscription rights have qualifying OS and assignment requirements; they are not a replacement for every underlying device license.
- **Automatic compliance:** FedRAMP, CJIS, ITAR, CMMC, or an agency authorization involves more than purchasing a subscription. Configuration, operating procedures, contracts, and the assessed boundary matter.

## Example: A Public-Sector Department

A department wants employees to collaborate on documents while reducing exposure of sensitive information. With the appropriate government environment and licensed services, it could:

1. Assign the required licenses to users and enable only the intended service plans.
2. Manage endpoints with Intune and define device-compliance requirements.
3. Configure Entra access controls and privileged administration.
4. Store shared work in SharePoint and OneDrive, using supported collaboration services.
5. Apply sensitivity labels, data loss prevention, and retention policies based on its records requirements.
6. Onboard supported Defender services and establish security-monitoring and incident-response procedures.
7. Use supported Purview audit and eDiscovery features for authorized investigations.

This is an illustrative operating model, not an implementation prescription or a compliance certification.

## Before You Purchase or Deploy

1. Validate organizational eligibility with Microsoft or an authorized government licensing partner. For general requests, use the [Government Validation System](https://usgovintake.embark.microsoft.com/?ReqType=General).
2. Identify the data types, regulations, contractual obligations, and required government environment.
3. Request an exact SKU and service-plan breakdown, including Teams, security, compliance, analytics, and voice entitlements.
4. Check each required feature against the government service descriptions and current Product Terms; do not use a commercial E5 feature chart as the only evidence.
5. Confirm qualifying Windows licenses, add-ons, dependencies, storage/capacity limits, and external collaboration requirements.
6. Obtain a current quote. Pricing depends on the environment, agreement, channel, term, and offer; this overview does not publish a universal price.
7. Plan tenant provisioning or migration, license assignment, policy configuration, service onboarding, and operational ownership.

**Bottom line:** Microsoft 365 G5 is an integrated government productivity and protection suite. Select the right cloud and validate the exact entitlements before treating it as a fit for your organization's requirements.

[Back to the Microsoft 365 overview](./README.md)

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->