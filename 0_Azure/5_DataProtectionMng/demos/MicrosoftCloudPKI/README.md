# Microsoft Cloud PKI - Certificate Management Overview

Atlanta, USA

[![GitHub](https://badgen.net/badge/icon/github?icon=github&label)](https://github.com) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-01-29

----------

<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Microsoft Cloud PKI - Certificate Management](https://www.microsoft.com/en-us/security/business/endpoint-management/microsoft-cloud-PKI)
- [Microsoft Cloud PKI for Microsoft Intune](https://learn.microsoft.com/en-us/intune/cloud-pki/)
- [Configure Microsoft Cloud PKI root and issuing CAs](https://learn.microsoft.com/en-us/intune/cloud-pki/configure-ca)
- [Bring your own certificate authority with Cloud PKI](https://learn.microsoft.com/en-us/intune/cloud-pki/configure-byoca)
- [Microsoft Intune pricing](https://www.microsoft.com/en-us/security/microsoft-intune-pricing)

</details>

**Purpose:** Explain how Microsoft Cloud PKI provides cloud-based certificate lifecycle management for Intune-managed devices, where it fits in an endpoint architecture, and what to validate before deployment.

## Short overview

Microsoft Cloud PKI is a Microsoft-managed PKI for Intune. It creates and hosts certification authorities, provides a SCEP registration authority, and supports certificate issuance and lifecycle operations for Intune-supported platforms.

It is designed to reduce or remove the need for on-premises PKI servers, NDES, and Intune certificate connectors for common SCEP certificate scenarios. It does not make every certificate use case automatically suitable. The customer must still define trust chains, relying parties, enrollment profiles, EKUs, revocation, certificate validity, licensing, and operational ownership.

<p align="center">
  <img src="./images/microsoft-cloud-pki-architecture.png" alt="Microsoft Cloud PKI architecture for Intune" width="900">
</p>

*Figure 1 — Intune manages the profiles while Cloud PKI hosts the CAs and SCEP registration authority.*

## What Cloud PKI provides

- A dedicated root and issuing CA hierarchy hosted by Microsoft services
- SCEP certificate enrollment for Intune-managed devices
- Root, issuing, and leaf certificate lifecycle operations
- Trust certificate profiles for each platform
- Certificate reporting and manual revocation
- Certificate Revocation List (CRL) and Authority Information Access (AIA) endpoints
- RBAC, scope tags, audit events, and custom role permissions
- Software-backed or Azure Managed HSM-backed keys depending on licensing and trial state

Supported device platforms include Windows, iOS/iPadOS, macOS, and Android. Devices must be enrolled in Intune and support the Intune SCEP certificate profile.

## Certificate lifecycle

The lifecycle should be designed around business use, not only certificate enrollment:

1. Define the certificate purpose and extended key usages.
2. Create the root and issuing CAs.
3. Download and distribute trust certificates to devices and relying parties.
4. Create platform-specific SCEP profiles.
5. Issue certificates using device-generated private keys.
6. Renew certificates before expiration.
7. Monitor health, expiry, issuance, and revocation.
8. Revoke certificates and verify relying-party behavior.

<p align="center">
  <img src="./images/microsoft-cloud-pki-lifecycle.png" alt="Microsoft Cloud PKI certificate lifecycle" width="900">
</p>

*Figure 2 — Plan the complete lifecycle before issuing the first certificate.*

## How certificate enrollment works

The Microsoft Cloud PKI architecture uses the following flow:

1. Intune administrator defines trusted certificates and SCEP profiles.
2. An Intune-managed device checks in and receives the profiles.
3. The device creates a certificate signing request and keeps its private key on the device.
4. The device sends the CSR and encrypted, signed SCEP challenge to the Cloud PKI SCEP service.
5. The validation service checks the identity, enrollment status, and challenge.
6. The issuing CA signs the validated request.
7. The signed certificate is delivered to the device.

No on-premises certificate connector is required for the standard Cloud PKI flow. Relying parties still need the CA certificates or trust chain and must verify revocation and certificate status as required.

## Deployment choices

Cloud PKI can be used as a cloud-native hierarchy or as bring-your-own-CA (BYOCA).

| Model | When it fits | Tradeoffs |
|---|---|---|
| **Cloud-native hierarchy** | No existing PKI, or a desire to reduce on-premises PKI operations | Microsoft hosts the root and issuing CAs; certificates and reliance still require careful design |
| **BYOCA** | An existing private CA or AD CS hierarchy must remain the trust anchor | Requires signing and uploading a CSR, private CA operations, chain management, and relying-party trust |
| **Mixed hierarchy** | Some workloads use Cloud PKI and others remain with existing PKI | Design separate EKUs, certificate profiles, revocation, monitoring, and ownership |

<p align="center">
  <img src="./images/microsoft-cloud-pki-deployment-choices.png" alt="Microsoft Cloud PKI deployment choices" width="900">
</p>

*Figure 3 — Use the model that preserves required trust and operational boundaries.*

## Prerequisites and design questions

- Is Microsoft Intune Plan 1 or Plan 2 already licensed?
- Is Cloud PKI included, trial, add-on, or Intune Suite capability for the tenant?
- Are the target devices enrolled and supported?
- Are Windows, iOS, macOS, Android SCEP profiles available and approved?
- Is a root and issuing CA hierarchy required, or can BYOCA fit?
- Which EKUs are needed for Wi-Fi, VPN, application authentication, email, or device identity?
- Which systems are relying parties?
- How will root and issuing certificates be distributed?
- How will certificate revocation be monitored and enforced?
- Who has RBAC permissions to create, read, revoke, and scope CAs?
- Is scope-tag isolation required?
- Is data residency or GCC High support relevant?
- Is a cloud-native hierarchy acceptable, or must an existing root remain in control?

## Licensing and availability

Cloud PKI requires an eligible Microsoft Intune or advanced-capability license in addition to the base Intune service. Organizations should validate current availability and pricing for their tenant, agreement, and region. Microsoft also offers trial options and a standalone Cloud PKI capability.

Licensing and included-capability eligibility can change. Confirm current tenant entitlements in the Microsoft 365 admin center or Intune licensing guidance rather than assuming that an annual plan or E5 inclusion applies to every subscription or environment.

## Operational considerations

- Create a CA capacity plan. Cloud PKI supports a limited number of CAs per tenant.
- Trial-created CAs may retain software-backed keys after a paid license is purchased.
- Licensed configurations can use Azure Managed HSM-backed CA keys.
- The CRL validity period is seven days and refreshes every 3.5 days.
- Reporting updates are not necessarily real-time; reconcile issuance and revocation in operational tooling.
- Revoke certificates when a device, user, or credential is compromised or retired.
- Test certificate trust on all relying parties before broad deployment.
- Document fallback and incident-response procedures.

## Demonstration checklist

- [ ] Confirm Intune Plan 1 or Plan 2 and Cloud PKI entitlement.
- [ ] Open `Tenant administration > Cloud PKI`.
- [ ] Create or review the two-tier root and issuing hierarchy.
- [ ] Download and distribute root and issuing trust certificates.
- [ ] Create a platform-specific SCEP profile.
- [ ] Enroll a test device.
- [ ] Validate certificate issuance and EKU.
- [ ] Validate Wi-Fi, VPN, or application authentication.
- [ ] Verify private key creation on the device.
- [ ] Confirm CRL and AIA behavior.
- [ ] Review reporting and revocation.
- [ ] Verify RBAC and scope tags.
- [ ] Document the fallback and lifecycle model.

## Badge

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
