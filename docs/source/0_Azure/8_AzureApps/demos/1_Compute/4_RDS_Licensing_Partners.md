# Windows Remote Desktop Services Licensing through Microsoft Partners

Atlanta, USA

[GitHub](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-12-18

----------


<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [License Remote Desktop Services with Client Access Licenses (CALs)](https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/rds-client-access-license)
- [Azure Virtual Desktop licensing](https://learn.microsoft.com/en-us/azure/virtual-desktop/licensing)
- [Find a Microsoft partner](https://partner.microsoft.com/en-us/partnership/find-a-partner)
- [Find partners in Microsoft Marketplace](https://marketplace.microsoft.com/en-us/partners)
- [CDW Logistics LLC, Microsoft partner profile](https://marketplace.microsoft.com/en-us/partners/de9231de-45f4-4325-ae07-8ae72052517e/Overview)

</details>

This guide summarizes the normal RDS licensing model for Windows Server Remote Desktop Services deployments. It is operational guidance, not a legal determination or substitute for the Microsoft Product Terms and an agreement with a licensing partner.

<details>
<summary><b>Table of Content</b> (Click to expand)</summary>

- [Licensing model](#licensing-model)
- [How to purchase through a partner](#how-to-purchase-through-a-partner)
- [Partner workflow](#partner-workflow)
- [Partner examples](#partner-examples)
- [Deployment checklist](#deployment-checklist)

</details>

## Licensing model

Each user or device that connects to a Remote Desktop Services session host or Azure Virtual Desktop session host running Windows Server needs a Remote Desktop Services (RDS) client access license (CAL).

| Model | Assigned to | Typical use | Operational consideration |
|---|---|---|---|
| Per device | A physical client device | Shared workstations, shift environments, kiosks | The license server tracks and renews device licenses. |
| Per user | A named user in Active Directory | Named users who connect from one or more managed devices | Licensing is not enforced by the session host; track purchased and used licenses for compliance. |

RDS CAL version compatibility matters. Later RDS CAL versions may be used with earlier Windows Server session hosts, but earlier CAL versions cannot access later Windows Server versions.

A Remote Desktop Licensing server installs, issues, and tracks RDS CALs. A Windows Server session host then checks with the license server before permitting a remote session. Microsoft documents a 120-day initial grace period, after which a valid RDS CAL is required.

<img src="./images/rds-partner-licensing-overview.svg" alt="RDS licensing and Microsoft partner decision overview" width="800">

Source: [Microsoft Learn, License Remote Desktop Services with Client Access Licenses (CALs)](https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/rds-client-access-license)

Source: [Microsoft partner directory](https://partner.microsoft.com/en-us/partnership/find-a-partner)

## How to purchase through a partner

Most organizations acquire RDS CALs, subscription rights, and related Microsoft licensing through an authorized Microsoft reseller or Cloud Solution Provider (CSP) partner. The purchase should align the partner quote with:

- Windows Server host edition and version.
- RDS role and connection-broker architecture.
- Per-user or per-device CAL model.
- CAL version required by the session-host version.
- Microsoft agreement, subscription, and true-up terms.
- Support, implementation, and license-management services.

Microsoft's partner directory is the public starting point for identifying a partner. CDW is publicly listed in Microsoft Marketplace with a U.S. Microsoft partner profile. CoreTek should be verified in the same directory before relying on a current listing or qualification; partner status and capabilities can change.

Use the following process for any named partner:

1. Search the Microsoft partner directory for the partner name.
2. Open the Microsoft profile and confirm the legal entity and country.
3. Ask whether the entity provides the required licensing or CSP transaction in the customer's jurisdiction.
4. Request a written quote that identifies the exact Microsoft product, edition, quantity, term, and purchasing agreement.
5. Verify the quote with Microsoft documentation or an authorized Microsoft licensing contact where entitlement is unclear.

## Partner workflow

<img src="./images/rds-partner-workflow.svg" alt="RDS licensing partner purchase and deployment workflow" width="800">

## Partner examples

Organizations can work with Microsoft partners that sell, implement, and support Windows Server, Remote Desktop Services, Azure Virtual Desktop, and Microsoft licensing. Use the **[Microsoft partner finder](https://partner.microsoft.com/en-us/partnership/find-a-partner)** to search for partners based on location, capability, industry, and the solution you need.

Examples to evaluate include:

- **CDW:** [Microsoft partner profile](https://marketplace.microsoft.com/en-us/partners/de9231de-45f4-4325-ae07-8ae72052517e/Overview)
- **CoreTek:** [Search the Microsoft Marketplace](https://marketplace.microsoft.com/en-us/partners?freetext=CoreTek)

Before engaging a partner, confirm its current Microsoft relationship, licensing channel, supported region, and ability to provide the required RDS or Azure Virtual Desktop services. Partner status and capabilities can change, so verify them through Microsoft's directory and the partner's named Microsoft account team.

## Deployment checklist

- Select per-user or per-device licensing based on how access is used, not only on convenience.
- Match RDS CAL versions to Windows Server session-host versions.
- Activate and configure Remote Desktop Licensing on a supported Windows Server host.
- Assign session hosts to the correct licensing server.
- Use Remote Desktop Licensing Manager or equivalent reporting to track use.
- Retain purchase records and partner quotes as the entitlement record.
- Review CAL reassignment, over-allocation, and license reporting at least annually.
- Revalidate partner status and Microsoft entitlement guidance before renewal or expansion.

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-12-18</p>
</div>
<!-- END BADGE -->
