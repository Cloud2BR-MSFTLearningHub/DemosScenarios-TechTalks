# Migration from Power BI Premium (P-SKUs) to Fabric (F-SKUs) - Overview

Costa Rica

[![GitHub](https://img.shields.io/badge/--181717?logo=github&logoColor=ffffff)](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-12-08

----------


<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Important update to Power BI Premium licensing](https://www.microsoft.com/en-us/licensing/news/power-bi-premium-sku-retirement)
- [Important update coming to Power BI Premium licensing - Blog](https://powerbi.microsoft.com/en-us/blog/important-update-coming-to-power-bi-premium-licensing/)
- [Power BI Premium to Microsoft Fabric migration overview](https://learn.microsoft.com/en-us/power-bi/support/premium-migration-overview)
- [Power BI Premium to Microsoft Fabric migration FAQ](https://learn.microsoft.com/en-us/power-bi/support/premium-migration-faq)
- [Microsoft Fabric concepts and licenses](https://learn.microsoft.com/en-us/fabric/enterprise/licenses#per-user-licenses)
- [Moving Fabric (Power BI) Workspaces from Premium or Free Trial to new F SKUs](https://techcommunity.microsoft.com/t5/healthcare-and-life-sciences/moving-fabric-power-bi-workspaces-from-premium-or-free-trial-to/ba-p/4176482)
- [Deploying Microsoft Fabric Capacity Using Terraform](https://murggu.medium.com/deploying-microsoft-fabric-azure-capacity-using-terraform-8dfcbab16f64)
- [Announcing the availability of Trusted workspace access and Managed private endpoints in any Fabric capacity](https://blog.fabric.microsoft.com/en-us/blog/announcing-the-availability-of-trusted-workspace-access-and-managed-private-endpoints-in-any-fabric-capacity?ft=All)
- [Migrate to Data Factory - Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/data-factory/upgrade-paths)
- [Fabric F64 capacity vs. Power BI Premium P1 capacity](https://community.fabric.microsoft.com/t5/General-Discussion/Fabric-F64-capacity-vs-Power-BI-Premium-P1-capacity/m-p/3708411)
- [Solved: Power BI Premium migration to Fabric - Microsoft Fabric Community](https://community.fabric.microsoft.com/t5/Service/Power-BI-Premium-migration-to-Fabric/td-p/3975917)
- [Data Factory documentation in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/data-factory/)
- [Microsoft Fabric changing the game: Exporting data and building the Lakehouse](https://blog.fabric.microsoft.com/en-US/blog/microsoft-fabric-changing-the-game-exporting-data-and-building-the-lakehouse/)
- [Export and sharing tenant settings - Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/admin/service-admin-portal-export-sharing)
- [Load data into your lakehouse with a notebook - Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-notebook-load-data)
- [How to copy data using copy activity - Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/data-factory/copy-data-activity)
- [Move and transform data with dataflow and data pipelines - Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/data-factory/transform-data)
- [Configure Multi-Geo support for Fabric](https://learn.microsoft.com/en-us/fabric/admin/service-admin-premium-multi-geo?tabs=power-bi-premium)
  
</details>

> [!IMPORTANT]
> 🔺 This approach is around `reassign workspaces without tenant migration`, if you decide to migrate the tenant in the future, you can do so with the workspaces already assigned to the new capacity.

> 🔺`Same geo but across region`.
>  The `multi-geography setup` in Microsoft Fabric allows you to deploy content to data centers in regions other than the home region of your Fabric tenant. This feature is particularly useful for multinational customers who need to address regional, industry-specific, or organizational data residency requirements.` In your example, if you have the US as the geography with Central US and West US 2 as regions, you can set up a Fabric capacity reservation in one of these regions. Once a capacity is created, it remains in that region, and any workspaces created under it will have their content stored in that region`. This approach ensures that `you don't need to move the home region`, which can simplify management and compliance. Click [here for more information about it](https://learn.microsoft.com/en-us/fabric/admin/service-admin-premium-multi-geo?tabs=power-bi-premium)

https://github.com/user-attachments/assets/16fd8e90-22cc-48d3-8dce-e79e4ee9789b



<details>
<summary><b>Table of Content</b> (Click to expand)</summary>

- [Overview](#overview)
- [Impact on Existing Reports and Dashboards](#impact-on-existing-reports-and-dashboards)
- [How to transition](#how-to-transition)
- [Same region](#same-region)
- [Across Region](#across-region)
- [For both approaches](#for-both-approaches)

</details>

## Overview 

| Update                          | Details                                                                                                                                                                                                 |
|---------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Retirement of P-SKUs** | Microsoft is consolidating purchase options and retiring Power BI Premium per-capacity (P-SKU) subscriptions. P SKUs remain available only to customers with an active Enterprise Agreement; new customers should purchase Microsoft Fabric capacity (F SKUs). Confirm current availability and renewal terms with Microsoft or your licensing partner before planning a purchase. |
| **Transition to Fabric SKUs** | **Flexibility:** F SKUs can be purchased in Azure with regional pricing and billing by the second (one-minute minimum).<br>**Azure integration:** F SKUs support Azure-native management, reservations, ARM APIs, and managed private endpoints.<br>**Unified platform:** Microsoft Fabric brings Power BI and the full Fabric workloads into one capacity model. |
| **Agreement considerations** | - **Enterprise Agreement (EA) customers:** P-SKU renewal and availability depend on the active EA and its end date. Plan to move to F SKUs before relying on P-SKU renewals.<br>- **Sovereign clouds:** Availability varies by cloud and region. Verify Microsoft Fabric and required workloads in the target sovereign environment. |

> Confirm exact contract dates, SKUs, and pricing with Microsoft or your licensing partner. Public documentation describes the general purchase and migration direction, but entitlement rules can vary by agreement.

> `P SKU`: Best for organizations focused solely on `Power BI` with fixed capacity needs and AutoScale. <br/>
> `F SKU`: Ideal for those looking for a `more integrated, flexible, and scalable solution` that leverages Azure’s full capabilities.

| Feature/Aspect                     | Power BI Premium (P SKU)                  | Fabric (F SKU)                              |
|------------------------------------|--------------------------------------------|---------------------------------------------|
| **Flexibility and Scalability**    | Fixed capacity with predefined resource limits. Suitable for organizations with stable, predictable workloads. | Offers flexible options, including pay-as-you-go and various sizes to better match dynamic needs. Ideal for organizations with fluctuating workloads. |
| **Integration with Azure**         | Primarily focused on Power BI capabilities. Limited integration with other Azure services. | Integrates Power BI with Azure Synapse Analytics and Azure Data Factory, providing a unified platform for comprehensive data analytics and processing. |
| **Autoscale** | Autoscale is available for Power BI Premium capacity. | Autoscale isn't available for Fabric capacities. Manually resize F SKUs or use capacity planning and workload monitoring. |
| **Azure-Only Features**            | Limited to Power BI features, with no access to exclusive Azure functionalities. | Provides access to additional Azure-only features, enhancing data processing, analytics, and integration capabilities. |
| **Microsoft Azure Consumption Commitment (MACC)** | Not eligible for MACC, meaning Azure consumption commitments cannot be applied towards purchasing P1 SKUs. | Eligible for MACC, allowing organizations to use their Azure consumption commitments towards purchasing Fabric SKUs, optimizing overall cloud spending. |
| **Usage and Workloads**            | Designed for enterprises needing a complete BI solution with fixed capacity. Suitable for stable, predictable BI workloads. | Supports a broader range of workloads, including those from Power BI, Azure Synapse, and Azure Data Factory. Ideal for organizations needing a versatile, integrated data analytics platform. |
| **Performance and Scalability**    | Fixed performance based on the purchased capacity. May require manual adjustments to handle increased demand. | Enhanced performance and scalability options, with the ability to scale resources dynamically based on actual usage and demand. |
| **Cost Management**                | Fixed cost based on the purchased capacity, with potential additional costs for overages. | Flexible cost management with pay-as-you-go options, allowing for better alignment with actual usage and budget optimization. |
| **Support and Maintenance**        | Standard support and maintenance as part of the Power BI Premium offering. | Enhanced support and maintenance options, leveraging the broader Azure ecosystem for comprehensive service management. |
| **Future-Proofing**                | Limited to the current capabilities of Power BI Premium. May require additional investments for future upgrades. | Future-proof with ongoing updates and enhancements as part of the Microsoft Fabric platform, ensuring access to the latest features and innovations. |

## Impact on Existing Reports and Dashboards

| Impact Area            | Details                                                                                                                                                                                                 |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Seamless Transition**| - **No Immediate Changes**: Your existing reports and dashboards will continue to function as they do now during the transition period.<br> - **Migration Support**: Microsoft provides tools and support to help migrate your content from P-SKUs to F-SKUs, ensuring a smooth transition. |
| **Enhanced Capabilities** | - **New Features**: Once migrated, you’ll have access to additional features and capabilities available in Microsoft Fabric, which can enhance your reports and dashboards.<br> - **Improved Performance**: Fabric SKUs are designed to offer better performance and scalability, which can improve the responsiveness and efficiency of your reports. |
| **Integration with Azure** | **Azure-Only Features**: You’ll gain access to Azure-only features that can be integrated into your existing reports and dashboards, providing more advanced analytics and data processing options. |
| **Data integrity** | Reassigning a workspace does not deliberately rebuild report or semantic model data. Validate refreshes, credentials, permissions, gateways, and large semantic models after migration. Some cross-region moves require redeployment of content. |
| **Components requiring recreation** | Workspaces that contain non-Power BI Fabric items cannot be moved between regions. Delete or migrate those items, move the workspace, and recreate or redeploy the Fabric items in the destination region as required. Large-storage-format semantic models also can't be moved between regions and must be redeployed. |

> [!IMPORTANT]
> - Data Refresh Settings: After migrating a workspace to a new capacity, the data refresh settings should remain intact. However, please verify the settings post-migration to ensure they are configured as expected. <br/>
> - Scheduled Refreshes: Make sure that no manual or scheduled refreshes are running during the migration process to avoid any conflicts or interruptions. <br/>
> - Capacity-Specific Features: Some features, like automatic page refresh for DirectQuery sources, are specific to Premium capacities and need to be reconfigured if the capacity type changes. <br/>
> - If `errors`, you can switch back to the old capacity, and troubleshoot.

## How to transition 

> Overall:
> - **Migrating workspace with only Power BI items** (`within the same region`): If the workspace contains only Power BI items (and no Fabric items), you can move the workspace to a different capacity within the same region. This process is supported and straightforward. <br/>
> - **Migrating workspace with only Power BI items** (`to a different region`): If the workspace contains only Power BI items (and no Fabric items), moving it to another region is not supported directly. However, you can perform a backup and restore of semantic models using Power BI Premium. For detailed steps, refer to the  [Backup and restore semantic models with Power BI Premium](https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-backup-restore-dataset) documentation. Also, review the [Considerations and limitations](https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-backup-restore-dataset#considerations-and-limitations) before proceeding. <br/>
> - **Migrating workspace with both Fabric and Power BI items** (`within the same region)`: If the workspace contains both Fabric and Power BI items, you can move it from one capacity to another within the same region. This migration is supported and can be done without any special considerations.
> - **Migrating a workspace with both Fabric and Power BI items** (`to a different region`): Workspaces that contain non-Power BI Fabric items cannot be moved between regions. Plan to delete or migrate those items, move the workspace only after it contains no non-Power BI Fabric items, and redeploy Fabric items in the destination region. This is a content migration, not just a capacity reassignment.

## Same region 

> [!NOTE]
> 🔺 If the resources are in the `same region`, it's just `reassigning the workspace compute -> Capacity`

> [!IMPORTANT]
> API Call for Bulk Migration: For multiple workspaces using an API call to get all workspaces in a capacity and then performing a bulk migration, could simplify the process and identify any workspaces that need manual intervention. Use this as reference [Solved: Re: Bulk Assign Workspace Capacity - Microsoft Fabric Community](https://statics.teams.cdn.office.net/evergreen-assets/safelinks/1/atp-safelinks.html), and [Admin - Groups GetGroupsAsAdmin](https://learn.microsoft.com/en-us/rest/api/power-bi/admin/groups-get-groups-as-admin)

1. **Review Current Capacity and Usage**:
     - Review the current usage and performance metrics of your P1 capacity.
     - Identify the workspaces, datasets, reports, and dashboards that need to be migrated.
2. **Plan the Transition**:
   - **Set a Timeline**: Determine a timeline for the transition, considering your current agreement's renewal date.
   - **Communicate with Stakeholders**: Inform all relevant stakeholders about the upcoming changes and timeline.
3. **Create Fabric SKU**: `-> Compute`
      | Service                | Steps                                                                                       |
      |-----------------------|---------------------------------------------------------------------------------------------|
      | Pay-as-you-go | - Log in to the Azure portal.<br> - Navigate to the resource group where you want to create the Fabric capacity.<br> - Within the resource group, select the option to create a new resource.<br> - Search for and select the Fabric capacity option.<br> - Follow the prompts to configure and create the Fabric capacity. |
      | Fabric Reservations   |      [Click here](https://github.com/Cloud2BR-MSFTLearningHub/DemosScenarios-TechTalks/blob/main/0_Azure/2_AzureAnalytics/0_Fabric/demos/12_FabricReservation.md) |

4. **Migrate Workspaces**: `-> Compute`
    1. Access Power BI Admin Portal
       - **Log In**: Open your web browser and go to the Power BI Admin portal. Log in using your administrator credentials.
       - **Navigate to Admin Portal**: Once logged in, click on the gear icon (⚙️) in the top right corner and select `Admin Portal` from the dropdown menu.

           <img width="550" alt="image" src="https://github.com/user-attachments/assets/ec0c32dc-17aa-46c5-9912-1f5920d7e0d3">

    2. Identify Workspaces: Identify the workspaces currently assigned to the P1 SKU that you want to migrate to the Fabric SKU
       - **Go to Workspaces**: In the Admin Portal, navigate to the `Workspaces` section. This will display a list of all the workspaces in your organization.

           <img width="550" alt="image" src="https://github.com/user-attachments/assets/d9441ad8-1919-49c5-baf4-e0eaec050332">

    3. Reassign Capacity 
       - **Manual Approach**:
          - **Select Workspace**: Click on the workspace you want to migrate. This will open the workspace settings.
          - **Change Capacity**: In the workspace settings, look for the `Capacity` section. You will see an option to change the capacity assignment.
          - **Select Fabric SKU**: From the dropdown menu, select the new Fabric SKU that you have purchased.
          - **Save Changes**: Click "Save" to apply the changes. The workspace will now be reassigned to the new Fabric SKU.
   
               <img width="550" alt="image" src="https://github.com/user-attachments/assets/3587658e-50b8-484a-b048-07de018a15fe">

         - **Bulk Assignment**:
            - Use the bulk assignment feature in the Admin Portal to reassign multiple workspaces at once.

               <img width="550" alt="image" src="https://github.com/user-attachments/assets/4c517df9-c79a-41bd-a21d-f0fb1b425aad">
              
            - Verify that all workspaces are correctly reassigned.

               <img width="550" alt="image" src="https://github.com/user-attachments/assets/1a6cbfdf-cde3-4eb4-a7d8-f66a28094059">

## Across Region

> [!NOTE]
> Use Multi-Geo to place a new Fabric capacity in another region. Moving an existing workspace across regions is not equivalent to moving tenant metadata or a P SKU: validate the [Multi-Geo limitations](https://learn.microsoft.com/en-us/fabric/admin/service-admin-premium-multi-geo#considerations-and-limitations), back up required content, and redeploy non-Power BI Fabric items where necessary.
>
> - Workspaces containing only supported Power BI items can be reassigned to a capacity in another region when the source and destination content supports the change.
> - Workspaces containing non-Power BI Fabric items cannot be moved between regions. Delete or otherwise migrate those items before moving the workspace, then recreate or redeploy them in the destination region.
> - Large-storage-format semantic models must be deployed again in the destination region; moving them is unsupported.


https://github.com/user-attachments/assets/3fd19a65-1fd7-47ea-bc3c-a73314bb2d0b


5. **Plan the destination**:
   - Create the Fabric capacity in Azure and select the required region.
   - Confirm that both capacities are active and keep them active until reassignment completes.
   - Inventory Power BI and non-Power BI items, gateways, refresh schedules, credentials, embedded dependencies, and large-storage semantic models.

6. **Prepare and move supported content**:
   - For workspaces that contain only supported Power BI items, reassign the workspace to the destination capacity from workspace settings or through the Admin portal.
   - Remove or redeploy non-Power BI Fabric items before moving a workspace; deleting or recreating items will need to follow your organization's backup and change-control process.
   - Redeploy large-storage-format semantic models in the destination region as new models, following [Microsoft's Multi-Geo limitations](https://learn.microsoft.com/en-us/fabric/admin/service-admin-premium-multi-geo#considerations-and-limitations).
   - Reconfigure data sources, gateway mappings, refresh schedules, credentials, and access where required. Do not treat exporting source data to CSV or Excel as a general migration method for semantic models.

## For both approaches

> [!NOTE]
> Verification and documentation are required for both same-region reassignment and across-region migration.
         
7. **Verify Migration**:
   - **Check Functionality**:
      1. **Verify Data Integrity**:
         - Compare row counts, checksums, or other data validation techniques to ensure data integrity.
         - Check for any data loss or corruption during the migration.
      2. **Test Reports and Dashboards**:
         - Thoroughly test all reports and dashboards to ensure they function correctly.
         - Look for any broken links, missing data, or performance issues.
   - **Monitor Performance**: 
      - Use the monitoring tools in Microsoft Fabric to track usage and performance metrics.
      - Identify any performance bottlenecks and optimize as needed.
      - Based on the performance metrics, adjust the capacity settings to optimize performance.
8. **Documentation and Backups**:
   - **Backup Data and Reports**:
      - Keep backups of your data and reports before and after migration.
      - Store backups in a secure location.
   - **Update Internal Documentation**: Reflect the changes in your internal documentation.
      - Document each step of the migration process.
      - Note any issues encountered and how they were resolved for future reference.
   - **Train Users**: Provide training sessions for users to familiarize them with any new features and capabilities of the Fabric SKU.
     
<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-12-08</p>
</div>
<!-- END BADGE -->
