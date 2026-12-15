# Free Trial Capacity

Costa Rica

[![GitHub](https://img.shields.io/badge/--181717?logo=github&logoColor=ffffff)](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-01-29

----------

> [!IMPORTANT]
> Each standard trial of a Microsoft Fabric capacity includes `64 capacity units`. `The person who initiates the trial becomes the Capacity administrator for that trial capacity`. Other users within the same tenant can also start their own Fabric trial and become Capacity administrators for their respective trial capacities. However, `there is a limit on the number of trial capacities that can be created per tenant`. If your tenant has reached this limit, you need to purchase a Fabric capacity, consider reservations for discounts.

<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Microsoft Fabric trial capacity](https://learn.microsoft.com/en-us/fabric/get-started/fabric-trial)
- [Are you ready? -> Buy a Microsoft Fabric subscription](https://learn.microsoft.com/en-us/fabric/enterprise/buy-subscription)
- [Roles in workspaces in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/get-started/roles-workspaces)
- [Plan your capacity size](https://learn.microsoft.com/en-us/fabric/enterprise/plan-capacity)
- [What's new and planned in Microsoft Fabric?](https://learn.microsoft.com/en-us/fabric/release-plan/overview)
- [Fabric Capacities â€“ Everything you need to know about whatâ€™s new and whatâ€™s coming](https://blog.fabric.microsoft.com/en-us/blog/fabric-capacities-everything-you-need-to-know-about-whats-new-and-whats-coming)
- [Securing Microsoft Fabric: User Authentication & Authorization Guidelines](https://techcommunity.microsoft.com/t5/fasttrack-for-azure/securing-microsoft-fabric-user-authentication-amp-authorization/ba-p/4210273)
- [Building Common Data Architectures with OneLake in Microsoft Fabric](https://blog.fabric.microsoft.com/en-us/blog/building-common-data-architectures-with-onelake-in-microsoft-fabric/)
- [Workspace roles in Lakehouse](https://learn.microsoft.com/en-us/fabric/data-engineering/workspace-roles-lakehouse)
- [Workspace roles in Fabric data warehousing](https://learn.microsoft.com/en-us/fabric/data-warehouse/workspace-roles)

</details>

<details>
<summary><b>Table of Content</b> (Click to expand)</summary>

- [Overview](#overview)
- [Roles in Workspaces in Microsoft Fabric](#roles-in-workspaces-in-microsoft-fabric)
- [How to extend trial period](#how-to-extend-trial-period)
- [How to reassign a license to a workspace](#how-to-reassign-a-license-to-a-workspace)

</details>

## Overview

> When you sign up for a `Microsoft Fabric trial`, you get access to the Fabric product workloads and resources for `60 days`.


| Feature                          | Details                                                                 |
|----------------------------------|-------------------------------------------------------------------------|
| Access Duration                  | 60 days                                                                 |
| Workloads and Features           | Full access (except Copilot and managed private endpoints)              |
| OneLake Storage                  | Up to 1 TB                                                              |
| License Type                     | Similar to Premium Per User (PPU)                                        |
| Collaboration Capabilities       | Create and collaborate on Fabric items (semantic models, warehouses, notebooks) |

Click here to follow the [steps to start the fabric capacity trial](https://learn.microsoft.com/en-us/fabric/get-started/fabric-trial#start-the-fabric-capacity-trial)

<img width="300" alt="image" src="https://github.com/user-attachments/assets/1151ba72-0be9-41d4-8c05-861d95cdd9b9">

https://github.com/user-attachments/assets/ff37f30a-7217-4b7e-9f35-d7ada27a5bd9

## Roles in Workspaces in Microsoft Fabric

> Microsoft Fabric workspaces use roles to manage permissions and capabilities. These roles ensure that users have the appropriate level of access and capabilities within a workspace.

| Role        | Permissions                                                                 |
|-------------|-----------------------------------------------------------------------------|
| Admin       | Full control, manage permissions, delete workspace                          |
| Member      | Add/remove people, create/modify content, share items                       |
| Contributor | Create/modify content, limited sharing capabilities                         |
| Viewer      | View/read content, no modification capabilities                             |

## How to extend trial period

> [!NOTE]
> - If you are an existing customer, please create a support request to ask for an extension so your assigned team can collaborate with the support team to extend your trial period. Provide your trial capacity ID and explain the reason for the extension. You can find your trial capacity ID in the Account Manager under Trial status. <br/>
> - If you a `new customer`, Contact the [Microsoft Sales Team](https://azure.microsoft.com/en-us/contact/#contact-sales) so they can engage with you and provide the best service. <br/>

- Under `settings`, go to `Admin portal`:

    <img width="550" alt="image" src="https://github.com/user-attachments/assets/3feb7a7b-8402-4810-a5f3-31488e0427a2">

- Click on `Capacity settings`, select the âš™ï¸, and copy the `Capacity ID`:

    <img width="550" alt="image" src="https://github.com/user-attachments/assets/a2defd0e-9068-4b08-8117-d59cb1563a90">


- Select âš™ï¸, and click on `Get Microsoft help`:

    <img width="550" alt="image" src="https://github.com/user-attachments/assets/77aef4a9-04ba-4194-91b8-b75c4bd2aedf">

- A window will open, prompting you to select the product with the issue. This window is the same as the one accessed by clicking `Admin portal`, under `Help + support`, then selecting `+ New support request`:

    <img width="550" alt="image" src="https://github.com/user-attachments/assets/fddbc6d4-9283-418a-add2-50bf345b6aa2">

- In the text box, write `Trial`, choose `Trial license expiration or renewal`:

    <img width="550" alt="image" src="https://github.com/user-attachments/assets/18a3913b-8ff3-48aa-8191-8697b7a44fa4">

    <img width="550" alt="image" src="https://github.com/user-attachments/assets/e72a1a9c-ba41-43cf-a638-01cd648e93db">

- It will propose some solutions:

    <img width="550" alt="image" src="https://github.com/user-attachments/assets/d0658777-fa30-4315-ad44-2d2f38d1b56c">

- Please click on the `Support` tab to select your `support plan`:

    <img width="550" alt="image" src="https://github.com/user-attachments/assets/69d02457-b9f6-4c4b-ac1c-b23c29566381">

> [!NOTE]
> If their trial period is extended without any action or request from the user, it is due to the Microsoft account team responsible for your company, as they are managing the request with the support team. <br/>

## How to reassign a license to a workspace

- If you have a `single workspace`, please go to `Workspace settings`:

  <img width="550" alt="image" src="https://github.com/user-attachments/assets/86cdaf9e-05ef-45c8-bd90-5931a3305bcb">

- Select `License info`, click on `Edit`:

  <img width="550" alt="image" src="https://github.com/user-attachments/assets/2e915b88-eafa-478f-872d-1a406aa52f0a">

- Scroll down to find your desired license type, choose the semantic model storage format (large is recommended for models larger than 10 GB), and click on `Select license`:

  <img width="550" alt="image" src="https://github.com/user-attachments/assets/bd16826d-dc4c-431a-aa4d-fc8a484b34c2">

> Now imagine you have multiple workspaces that you need to reassign to the same license type:

- Select âš™ï¸, click on `Admin portal`:

  <img width="550" alt="image" src="https://github.com/user-attachments/assets/d3f999aa-1da4-4682-baea-bcfa51b5a5eb">

- Within `Workspaces`, select the desired workspaces and click on `Reassign workspace`. Then, choose your license and click `Save`:

    <img width="550" alt="image" src="https://github.com/user-attachments/assets/74a2e65e-7c23-479b-9a83-656e1a429b68">


https://github.com/user-attachments/assets/f9356fb8-c824-45ad-bd8e-010cd152ddfc


<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
