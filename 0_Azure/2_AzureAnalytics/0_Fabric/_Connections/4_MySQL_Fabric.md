# MySQL and Fabric connection

Costa Rica

[![GitHub](https://img.shields.io/badge/--181717?logo=github&logoColor=ffffff)](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-01-29

------------------------------------------




<details>
<summary><b>List of References</b> (Click to expand)</summary>

<details>
<summary><b>Table of Contents</b> (Click to expand)</summary>
  
 - [Set up your MySQL database connection](https://learn.microsoft.com/en-us/fabric/data-factory/connector-mysql-database)
 - [MySQL Connection in Power Query](https://community.fabric.microsoft.com/t5/Desktop/Mysql-Connection/td-p/2650110)
  
</details>

</details>## Overview 

| **Deployment Type**            | **Suggested Connection Method**                                                                 | **Security Considerations**                                                                 |
|--------------------------------|--------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------|
| On-Premises Deployment         | MySQL Database Connector in Dataflow Gen2 with On-Premises Data Gateway, [click to see more about Connecting Microsoft Fabric to On-Premises MySQL](https://github.com/Cloud2BR-MSFTLearningHub/DemosScenarios-TechTalks/blob/main/0_Azure/2_AzureAnalytics/0_Fabric/_Connections/4_OnPremMYSQL.md#connecting-microsoft-fabric-to-on-premises-mysql)                     | Secure connection using on-premises data gateway, supports Basic and Windows authentication. |
| Infrastructure as a Service (IaaS) | MySQL Database Connector in Dataflow Gen2 or Power Query                                  | Secure connection using cloud provider's security features, supports various authentication types. |
| Platform as a Service (PaaS)   | Power Query                                                                                 | Managed service with built-in security features, supports organizational account authentication. |
| Database as a Service (DBaaS)  | Power Query                                                                                 | Fully managed service with automated security updates, supports various authentication types. |
| Dedicated Server               | MySQL Database Connector in Dataflow Gen2 with On-Premises Data Gateway                     | Secure connection using on-premises data gateway, supports Basic and Windows authentication. |
| Shared Server                  | MySQL Database Connector in Dataflow Gen2 or Power Query                                   | Secure connection using appropriate authentication methods, supports various authentication types. |
| Multicloud Environments        | Power Query                                                                                 | Secure connection using cloud provider's security features, supports various authentication types. |
| Private Cloud                  | MySQL Database Connector in Dataflow Gen2 with On-Premises Data Gateway                     | Secure connection using on-premises data gateway, supports Basic and Windows authentication. |

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->