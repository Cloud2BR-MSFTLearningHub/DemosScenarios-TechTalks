# View and Change Sensitivity Labels for Shared PDFs

Atlanta, USA

[GitHub](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-12-23

----------



<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [View protected files with Microsoft Purview Information Protection viewer](https://support.microsoft.com/en-us/security/view-protected-files-with-microsoft-purview-information-protection-viewer)
- [Label and protect files in File Explorer in Windows](https://support.microsoft.com/en-gb/windows/experience/fileexplorer/label-and-protect-files-in-file-explorer-in-windows)

</details>

## Purpose

This guide explains how to open protected PDFs that someone shared with you, verify the rights assigned to your account, and determine whether you can change the sensitivity label on one or both PDFs.

> **Viewing and relabeling are different operations.** The Microsoft Purview Information Protection viewer lets an authorized person read a protected file and inspect its permissions. It is not a sensitivity-label editor. Label changes must be made to the original file through a supported labeling experience, by someone with the required rights.

## View a Protected PDF

![Five-step workflow for receiving, opening, authenticating to, viewing, and checking permissions on a protected PDF](./images/purview-protected-pdf-viewing.png)

1. Open the shared PDF from the attachment, email link, SharePoint, OneDrive, Teams, or File Explorer.
2. If Windows cannot identify a supported app for a `.pfile`, `.ppdf`, or another protected file extension, select **Open with** > **Information Protection Viewer**.
3. Sign in with the work or school account to which the file was shared. If a personal email address was used to protect the file, use the corresponding Microsoft account.
4. Use the viewer's **View Permissions** option to identify the file owner and the rights granted to you, such as view, edit, copy, or print.
5. Use the viewer's **Save As** option only when the control is available and policy permits it. The resulting copy does not retain the original file protection.

You do not need to save an unprotected copy merely to inspect the PDF. Keep the file protected and contact the sender when your account can view it but cannot perform the action you need.

## Before Changing a Label

A sensitivity label can do more than display a name. Depending on tenant policy, it can apply visible markings, encrypt the file, restrict usage rights, or require justification before a change.

Check these points before relabeling:

| Question | Why it matters |
| --- | --- |
| Are you changing the original shared file or a downloaded copy? | Relabeling a local copy does not update the shared original. |
| Is your account the owner or assigned an edit/change-permission right? | Viewing a protected PDF does not necessarily grant permission to modify its label. |
| Is Microsoft Purview Information Protection installed and connected to your organization? | The File Explorer labeler context menu is supplied by the Purview information protection client. |
| Does policy allow the target label? | A tenant can require justification, block downgrades, or prevent removing protection. |
| Must both PDFs keep the same access scope? | Apply a different label separately when the PDFs have different owners, audiences, or handling requirements. |

## Change the Label on One or Two PDFs

On a supported Windows device with the Microsoft Purview Information Protection client:

1. In File Explorer, locate the original PDFs.
2. Select the first PDF, or select both PDFs with `Ctrl` when they should receive the same label.
3. Right-click the selection and choose **Apply sensitivity label with Microsoft Purview**.
4. Choose an organization-approved label in the **Microsoft Purview Information Protection File Labeler** dialog.
5. Complete any required justification or confirmation.
6. Select **Apply**, wait for **Work finished**, and close the dialog.
7. Repeat the process for the second PDF if it needs a different label.
8. Reopen the PDFs and select **View Permissions** to verify the applied label and usage rights.

!!! warning
    Do not remove a label or downgrade protection to work around a policy. If your organization blocks the requested change, ask the document owner or an authorized administrator to review the business need and apply the approved label.

## Decision Guide

![Decision guide for editing a sensitivity label, contacting the owner, requesting a policy exception, and recognizing viewer-only access](./images/purview-sensitivity-label-decision.png)

| Situation | Correct action |
| --- | --- |
| You can edit the original PDFs and the labeling control is available. | Use the File Explorer labeler and apply the approved label to the original files. |
| You only received a view-only protected copy. | Ask the owner or an administrator to relabel the shared original. |
| The target label is hidden or the change is blocked. | Confirm your account, tenant, licensing, and policy; then contact the security or compliance team if needed. |
| The files were downloaded from SharePoint, OneDrive, or Teams. | Decide whether the authoritative copy is online. Modify the online original or replace it through the sharing service; a downloaded copy is not automatically synchronized. |
| A PDF opens only in the viewer and **Save As** is available. | Save a copy only if you are authorized to create one. Do not treat that copy as the shared original. |

## Update PDFs Shared Through SharePoint, OneDrive, or Teams

For organization-managed collaboration locations, use the authoritative shared copy:

1. Confirm that the files are the correct online originals, not local duplicates.
2. Have an authorized owner apply the new sensitivity label in a supported Microsoft 365 or Purview labeling experience.
3. Verify that the label remains on the file after the change.
4. Reopen or share the same online link and confirm recipients can still perform their intended actions.
5. Do not attach a newly labeled local copy unless the owner intends to replace or version the original.

If the sensitivity label controls encryption or permissions, changing it can also change who can open, copy, edit, or print the PDFs. Test with the intended recipient after the owner completes the change.

## Troubleshooting

### The labeling menu is missing

- Confirm that the Microsoft Purview Information Protection client is installed.
- Sign in with the organization's supported account.
- Restart File Explorer after installation or policy assignment.
- Ask the administrator whether labels are published to your account and whether PDF labeling is enabled.

### The label cannot be lowered or removed

Policy can require a reason or prohibit the action. Use the organization's approved exception process rather than creating an unprotected copy.

### The file opens, but the label control does not

You may have viewer access but not edit or export permission. Use **View Permissions**, note the owner, and ask that owner to make the change.

### The recipient cannot open the relabeled PDF

Confirm that the label's protection settings include the recipient and that they sign in with the same identity used for sharing. Ask the owner to review the permissions rather than removing protection broadly.

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
