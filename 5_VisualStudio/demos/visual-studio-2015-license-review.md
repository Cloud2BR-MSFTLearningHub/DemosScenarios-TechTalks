# Visual Studio 2015 license review

> **Purpose:** Help a partner or customer prepare for a review when they ask whether a Visual Studio 2015 license can still be reviewed or used today.

> **Scope:** Visual Studio licensing facts available in December 2026. This is a review guide, not a legal determination.

## Short answer

Separate four facts before making a determination:

1. **What was purchased:** a Visual Studio Subscription, a standalone perpetual Professional license, or a different Visual Studio-related entitlement.
2. **How it was purchased:** CSP, EA or another Volume Licensing agreement, Marketplace, Microsoft Store, or retail.
3. **Who is licensed:** named users and intended use.
4. **Which rights remain:** perpetual IDE eligibility, active subscription status, and keys that were claimed or retained.

An old purchase does not automatically disappear, but an expired subscription may no longer provide subscription downloads or allow new product keys to be claimed.

<p align="center">
  <img src="./images/visual-studio-2015-review-flow.png" alt="Visual Studio 2015 license review decision flow" width="900">
</p>

*Figure 1 â€” Start with purchase evidence, then validate the channel, user, rights, and outcome.*

## Today: review steps

### 1. Identify the edition and user

Record:

- Licensed individual's name or identity
- Edition: Enterprise, Professional, Test Professional, MSDN Platforms, or standalone Professional
- Agreement or subscription number
- Purchase date and transaction evidence
- Intended use: development, test, demonstration, build, or production
- Whether the user is an employee, contractor, or external developer

An installation or downloaded file is not proof of the right to use the software. Match the edition and media to the purchase evidence and assigned user.

### 2. Identify the purchase channel

| Channel | Where to review the entitlement |
|---|---|
| **EA / Volume Licensing** | Microsoft licensing agreement, Purchase evidence, and the applicable Volume Licensing portal |
| **CSP** | Partner Center for the partner or the customer's Microsoft 365 admin center entitlement view |
| **Visual Studio Subscription** | `my.visualstudio.com` |
| **Retail / standalone** | Retail invoice, product pack, license confirmation, or EULA |

For CSP on-premises software, customers or partners use the relevant Microsoft portal to view and download software and keys. A CSP download link is time-limited. Preserve the media and key using the customer's approved process if continued use is permitted.

For EA and Volume Licensing customers, use the agreement, line-item evidence, Product Terms, Product Use Rights, and the applicable portal rather than assuming an old agreement makes every product available.

<p align="center">
  <img src="./images/visual-studio-2015-csp-vs-ea.png" alt="CSP versus EA Visual Studio 2015 review paths" width="900">
</p>

*Figure 2 â€” CSP and EA use different entitlement and key-review paths.*

### 3. Determine perpetual IDE rights

Some Visual Studio Subscriptions provide perpetual use rights to the IDE. The Visual Studio licensing guidance explains that an eligible former subscriber may continue to use the qualifying IDE version after the subscription expires. Benefits, future updates, downloads, and cloud benefits may stop with the subscription.

For 2015:

- Confirm the edition and purchase date.
- Confirm whether the subscription or standalone license qualifies for perpetual use.
- Use the "current version" covered at the time of the entitlement, as defined by the applicable guidance and terms.
- Do not assume that an expired subscription continues to provide updates or active subscription benefits.

### 4. Review product keys

- **Before subscription expiration:** Claim and export keys from the Visual Studio Subscriptions Product Keys page.
- **After subscription expiration:** New keys cannot be claimed in the subscription portal. Previously claimed keys can continue to function normally, subject to their installation limits.
- **MAK key:** Used for eligible Volume Licensing installations and can activate multiple installations within applicable limits.
- **Retail key:** Use the key supplied with the original retail purchase.
- **Static activation key:** May be used for installations that do not require activation.
- **No key/sign-in activation:** Apply to newer products that use account sign-in instead of a product key.

The key type and Notes column identify how a key should be used. Do not add real keys to source control or documentation.

### 5. Validate media and activation

Use media from an authorized source:

- Visual Studio Subscriber Downloads
- Microsoft Download Center
- Customer Volume Licensing portal
- Authorized CSP download experience
- Retail media or authorized reseller media

Confirm that the media edition and language match the entitlement.

### 6. Decide whether a new subscription is required

The customer may need to renew or purchase a current subscription for:

- Updates or future Visual Studio versions
- Current subscription downloads and benefits
- Azure credits
- Current subscriber support benefits
- Active Visual Studio Subscription portal access

Continuing to use 2015 should be based on valid perpetual rights or a valid standalone/perpetual entitlement.

## CSP review branch

1. Locate the customer tenant and original software/subscription order in Partner Center.
2. Confirm whether the SKU was perpetual on-premises software or a Visual Studio subscription.
3. Verify the partner's and customer's authorization to retrieve the key and download.
4. Retrieve any currently available download and key from the applicable portal.
5. Export or record the key in an approved secret or license-management system.
6. Reconcile installed devices and users against the purchased quantities and named-user entitlement.
7. If the portal no longer exposes the old entitlement, preserve the invoice, order ID, agreement evidence, key, and support record, then ask Microsoft licensing support or the partner to validate the transaction.

## EA review branch

1. Identify the specific EA, Enrollment, and line item covering the purchase.
2. Confirm whether it was a Visual Studio Subscription/Visual Studio with MSDN, standalone Professional, or a different SKU.
3. Review the agreement period and whether Software Assurance or a subscription term was active.
4. Use the applicable Volume Licensing administrator and portal to confirm downloads and keys.
5. Check whether the key is MAK or KMS and preserve activation evidence.
6. Use the Microsoft Product Terms and Product Use Rights applicable to the purchase date and agreement terms for the final determination.

## Customer review checklist

<p align="center">
  <img src="./images/visual-studio-2015-evidence-checklist.png" alt="Visual Studio 2015 customer evidence checklist" width="900">
</p>

*Figure 3 â€” Use this evidence checklist to prepare the customer conversation.*

- [ ] Identify entitlement by SKU, edition, agreement, and purchase date.
- [ ] Identify the channel: CSP, EA, retail, Marketplace, or Microsoft Store.
- [ ] Identify each user allowed to use the software.
- [ ] Confirm whether the Visual Studio Subscription is active or expired.
- [ ] Confirm whether perpetual IDE use rights apply.
- [ ] Preserve any previously claimed key.
- [ ] Verify the key type and activation limit.
- [ ] Match the download media and edition to the entitlement.
- [ ] Confirm whether separate production, operating system, SQL Server, or Azure DevOps Server licenses are required.
- [ ] Escalate ambiguous historical rights to Microsoft licensing support or a qualified licensing professional.

## Evidence to collect

- Purchase or renewal invoice
- SKU and edition
- Agreement or subscription number
- Customer tenant and portal administrator
- Purchase date and final renewal date
- Assignment or named-user list
- Key export or key record
- Installation evidence and edition
- Download source
- CSP order or EA line-item reference
- Support case or Microsoft licensing determination

## Example output

```text
Review status: Conditional
Product: Visual Studio 2015 Professional
Entitlement: EA Visual Studio Subscription; purchased 2015
Subscription status: Expired
Perpetual IDE right: Pending Microsoft entitlement validation
Key source: Previously claimed MAK; retained by customer
Users: 5 named developers
Installed devices: 8
Other users: 2 contractors require separate named-user review
Action: Validate EA line item and key; confirm activation history; determine install scope
```

<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Visual Studio Licensing Guidance](https://www.microsoft.com/licensing/guidance/Visual-Studio)
- [Visual Studio Pricing: Compare Subscription Plans & Costs](https://visualstudio.microsoft.com/vs/pricing/?tab=paid-subscriptions)
- [Visual Studio 2015 Licensing White Paper](https://www.microsoft.com/en-us/download/details.aspx?id=13350)
- [Subscriptions available through Volume Licensing](https://learn.microsoft.com/en-us/visualstudio/subscriptions/buy-activate-volume-license)
- [What happens when a Visual Studio Subscription expires?](https://learn.microsoft.com/en-us/visualstudio/subscriptions/subscription-expiration)
- [Find and claim product keys in Visual Studio Subscriptions](https://learn.microsoft.com/en-us/visualstudio/subscriptions/find-keys)
- [Sell on-premises software through CSP](https://learn.microsoft.com/en-us/partner-center/customers/csp-on-premises-software)
- [Microsoft Licensing Resources and Documents](https://www.microsoft.com/licensing/docs)
- [Visual Studio licenses and EULA directory](https://aka.ms/VisualStudioLicenses)

</details>