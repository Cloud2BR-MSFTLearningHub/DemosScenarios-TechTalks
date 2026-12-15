# Azure MySQL: <br/> Backup (BU) & Disaster Recovery (DR) - Overview

Costa Rica

[![GitHub](https://badgen.net/badge/icon/github?icon=github&label)](https://github.com) 
[![GitHub](https://img.shields.io/badge/--181717?logo=github&logoColor=ffffff)](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-12-06

----------

<details>
<summary><b>List of References </b> (Click to expand)</summary>

- [Backup and restore in Azure Database for MySQL - Flexible Server](https://learn.microsoft.com/en-us/azure/mysql/flexible-server/concepts-backup-restore)
- [Back up an Azure Database for MySQL flexible server by using Azure Backup (preview)](https://learn.microsoft.com/en-us/azure/backup/backup-azure-mysql-flexible-server)
- [Migrate your MySQL database to Azure Database for MySQL - Flexible Server using dump and restore](https://learn.microsoft.com/en-us/azure/mysql/flexible-server/concepts-migrate-dump-restore)
- [Trigger on-demand backup of an Azure Database for MySQL - Flexible Server instance by using the Azure portal](https://learn.microsoft.com/en-us/azure/mysql/flexible-server/how-to-trigger-on-demand-backup)
- [Same-zone HA architecture](https://learn.microsoft.com/en-us/azure/mysql/flexible-server/concepts-high-availability#same-zone-ha-architecture)

</details>

## Content 

- [Overview](#overview)
- [Backup BU for MySQL on Azure](#backup-bu-for-mysql-on-azure)
  - [Automated Backups](#automated-backups)
      - [Change Backups Retention Policy and Redundancy](#change-backups-retention-policy-and-redundancy)
      - [Point-in-Time Restore PITR](#point-in-time-restore-pitr)
  - [Manual Backups](#manual-backups)
      - [On-Demand Backups](#on-demand-backups)
      - [Exporting Data](#exporting-data)
  - [Backup Storage](#backup-storage)
      - [Backup Redundancy Option](#backup-redundancy-option)
- [Disaster Recovery DR for MySQL on Azure](#disaster-recovery-dr-for-mysql-on-azure)
- [High Available HA Servers](#high-available-ha-servers)

## Overview

> **Azure Backup preview:** Microsoft has paused its separate Azure Backup
> preview for MySQL Flexible Server; do not configure new backups through that
> preview until further notice. This is separate from the server's native backup
> features described below. See [Azure Backup guidance](https://learn.microsoft.com/en-us/azure/backup/backup-azure-mysql-flexible-server).

> **MySQL versions:** Standard support for MySQL 5.7 ended September 30, 2026;
> standard support for 8.0 ends January 31, 2027. Extended support is automatically
> charged for running servers after standard support ends. Review the
> [version support policy](https://learn.microsoft.com/en-us/azure/mysql/concepts-version-policy).

| **Feature** | **Description**| **Limit**| **Use Cases**|
|---------|---------------|--------| -------|
| **Read Replicas**    | Read replicas are copies of the primary MySQL server that are used to offload read operations and improve read scalability. They can be created in the same or different regions and can be promoted to standalone servers in case of a primary server failure. | Up to **10** read replicas can be created per primary server.| - **Scaling Read-Intensive Workloads**: Offload read operations to replicas to improve performance.<br/>- **Disaster Recovery**: Promote replicas to standalone servers in case of primary server failure.<br/>- **Global Distribution**: Improve data access speed by placing replicas closer to users in different regions. |
| **Manual Backups**   | Manual backups are on-demand backups that you can create at any time. These backups capture a restore point; verify the server's configured backup redundancy. | Up to **50** on-demand manual backups can be created per server.| - **Data Protection**: Ensure data protection by creating backups before major changes or updates.<br/>- **Quick Recovery**: Use manual backups as restore points to quickly recover from data corruption or accidental deletions.<br/>- **Compliance**: Maintain backups for compliance and auditing purposes. |

> [!NOTE]
> Quick reference on how to create an Azure Database for MySQL Flexible Server:

https://github.com/user-attachments/assets/1c6efd8a-987a-46ac-a81d-6d4ae74b07fd

## Backup (BU) for MySQL on Azure

- Automated snapshot and transaction-log backups use the server's backup configuration.
- On-demand backups are retained according to the server's backup retention policy.

> [!IMPORTANT]
> The backup process includes `automated daily snapshot backups and frequent transaction log backups`. The `first snapshot backup is scheduled immediately after the server is created`, and `subsequent snapshots are taken daily. Transaction log backups occur every five minutes, capturing all changes made to the database since the last transaction log backup`. If a scheduled backup fails, the backup service retries every 20 minutes until a successful backup is taken. These backup failures might occur due to heavy transactional production loads on the server instance. In cases of high transaction loads, the backup service may perform multiple backups per day to ensure reliable and quicker restoration using these backups. For MySQL 5.7 servers, long-running or large transactions can prevent global instance-level lock acquisition, which is required for successful daily backups.

| **Category**          | **Description**                                                                                                                                                                                                                       |
|-----------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Automated Backups** | The service takes snapshots and transaction-log backups for point-in-time restore. Configure retention from 1 to 35 days; the default is 7 days. |
| **Manual Backups** | Create on-demand backup restore points. For a separate logical export, use a supported tool such as `mysqldump`. |
| **Backup Storage** | The default is LRS for same-zone HA or no HA, and ZRS for zone-redundant HA. GRS is optional and subject to configuration and regional support. |

### Automated Backups

> `Automated Backups` for Azure Database for MySQL ensure that your data is regularly backed up without manual intervention.

#### Change Backups Retention Policy and Redundancy

> Azure Database for MySQL takes snapshots and transaction-log backups. Backup redundancy depends on the server's configuration; GRS is not the default.

1. **Access the Azure Portal**: Navigate to the Azure Portal and sign in with your credentials.
2. **Navigate to Your MySQL Flexible Server**: In the Azure Portal, go to `All resources` and select your Azure Database for MySQL Flexible Server instance.
3. **Compute + Storage Settings**: In the left-hand menu, under `Settings`, select `Compute + storage`.
4. **Backup Retention**:
   - In the `Backups` section, you will find the slider labeled `Backup retention period in days`.
   - Use the slider to set the retention period for automated backups, which can range from 1 to 35 days.

   https://github.com/user-attachments/assets/769fa81a-450f-4cd9-a4d9-8f4f227c01c9

5. **Backup Redundancy**:
   - Below the retention slider, you will see options for backup redundancy, select the desired redundancy option based on your requirements:
     - **Locally-redundant**: Keeps multiple copies of your data within a single region.
     - **Geo-redundant**: Replicates data to a secondary region to ensure durability and availability.

    https://github.com/user-attachments/assets/ea53958a-ca3e-4100-a527-d0e46cdb992e

#### Point-in-Time Restore (PITR)

> This feature allows you to restore your database to any point within the retention period, providing flexibility in case of accidental data loss or corruption.

> [!NOTE]
> When you initiate a PITR, you specify the exact point in time to which you want to restore the database. <br/> 
> - The restore process uses the daily snapshots and transaction log backups to reconstruct the database state at the specified point in time.
> - The restore operation `creates a new MySQL Flexible Server instance with the restored data`. You need to provide a new server name for the restored instance during the restore process

1. **Access the Azure Portal**: Navigate to your Azure Database for MySQL instance.
2. **Restore**: Under the `Overview` section. Choose the `Restore` option and specify the point-in-time to which you want to restore your database.

      <img width="550" alt="image" src="https://github.com/user-attachments/assets/d3ddc0e7-331d-44ec-b9e1-a3a38e54c325" />

      https://github.com/user-attachments/assets/0eeb96cf-07c6-40f1-9921-64f2c775d228

### Manual Backups

> `Manual Backups` provide additional control over backup operations, allowing you to create backups on demand.

> [!IMPORTANT]
> These backup files cannot be exported. The backups can only be used for restore operations in Azure Database for MySQL Flexible Server. You can also use [mysqldump](https://learn.microsoft.com/en-us/azure/mysql/flexible-server/concepts-migrate-dump-restore#dump-and-restore-using-mysqldump-utility) from a MySQL client to copy a database.

#### On-Demand Backups

> Create on-demand backups as restore points and verify your server's configured backup redundancy.

1. **Access the Azure Portal**: Navigate to your Azure Database for MySQL instance.
2. **Backup Settings**: Under the `Settings` section, select `Backup and Restore`.

     <img width="550" alt="image" src="https://github.com/user-attachments/assets/e4aab7b9-4d16-4a5c-8817-6ccab7ec555e" />

3. **Backup Now**: Click on `Backup` and provide a custom name for the backup.

     <img width="550" alt="image" src="https://github.com/user-attachments/assets/756a6512-267e-47a4-a2c5-4b182f4f28bd" />

     https://github.com/user-attachments/assets/0f3743ca-9098-45a4-82c9-e67593e4ffcc

#### Exporting Data

> You can export your MySQL database using the `mysqldump` utility, which generates a logical backup of the database. This backup can be stored in Azure Blob Storage or downloaded locally for additional safety.

1. **Use `mysqldump` Command**: Open a terminal and run the following command. Click [here](https://learn.microsoft.com/en-us/azure/mysql/flexible-server/concepts-migrate-dump-restore#dump-and-restore-using-mysqldump-utility) to get more information.

   ```bash
   mysqldump --host "$MYSQL_HOST" --user "$MYSQL_USER" --password "$MYSQL_DATABASE" > backup.sql
   ```

2. **Upload to Azure Blob Storage**: Use Azure CLI or Azure Portal to upload the dump file to Azure Blob Storage.

### Backup Storage

> [!IMPORTANT]
> By default Azure Database for MySQL Flexible Server backup storage is: <br/>
> - Locally redundant for servers with same-zone high availability (HA) or no high availability configuration.
> - Zone redundant for servers with zone-redundant HA configuration.

> [!NOTE]
> - `Zone-redundant High Availability` to support zone redundancy is current surfaced as a `create time operation only`.
> - `Zone-redundant High Availability server geo-redundancy` can only be `enabled/disabled at server create time`.

<img width="550" alt="image" src="https://github.com/user-attachments/assets/56387aee-7f18-4ffa-984d-ecd1c959304c" />

#### Backup Redundancy Option

| **Backup Redundancy Option** | **Description**| **Characteristics**| **When to Use**|
|------------------------------|------------|------------------------|----------------------------|
| **Locally Redundant Storage (LRS)** | - Multiple copies of backups are stored in the same datacenter.<br/>- Protects against server rack and drive failures.<br/>- Provides at least `99.999999999%` (11 9's) durability of backup objects over a given year.<br/>- Default for servers with same-zone HA or no HA configuration. | - Data replication within a single data center.<br/>- High durability within the same region.<br/>- Cost-effective.<br/>- Suitable for non-critical applications. | - When cost savings are a priority.<br/>- When the risk of regional outages is acceptable.<br/>- For servers with same-zone HA or no HA configuration. |
| **Geo-Redundant Storage (GRS)** | - Multiple copies of backups are stored within the region and replicated to its geo-paired region.<br/>- Provides at least `99.99999999999999%` (16 9's) durability of backup objects over a given year.<br/>- Enabled at server create time for geo-redundant backup storage.<br/>- Can be moved from LRS to GRS post-creation.<br/>- Supported for servers in any Azure paired regions. | - Data replication across geo-paired regions.<br/>- Highest durability and availability.<br/>- Protection against regional disasters.<br/>- Ability to restore in a different region. | - For applications requiring the highest level of durability and availability.<br/>- When protection against regional disasters is critical.<br/>- When the ability to restore in a different region is needed. |
| **Zone-Redundant Storage (ZRS)** | - Multiple copies of backups are stored within the availability zone and replicated to another availability zone in the same region.<br/>- Provides at least `99.9999999999%` (12 9's) durability of backup objects over a given year.<br/>- Selected at server create time for zone-redundant HA.<br/>- Backup storage remains zone-redundant even if HA is disabled post-creation. | - Data replication across multiple availability zones.<br/>- Higher availability and resilience against zone-level failures.<br/>- Meets data residency requirements within a country/region. | - For mission-critical applications requiring high availability.<br/>- When protection against zone-level failures is needed.<br/>- When data residency requirements must be met. |

## Disaster Recovery (DR) for MySQL on Azure

- **HA within a region:** Same-zone or zone-redundant HA provides an automatically
  managed standby and failover within the same region. The standby is not a read
  replica. See [HA architectures](https://learn.microsoft.com/en-us/azure/mysql/flexible-server/concepts-high-availability).
- **Cross-region read replicas:** Eligible servers can use asynchronously
  replicated read replicas in supported regions. Replication lag can cause data
  loss in a disaster; promotion is an explicit recovery action, not automatic
  cross-region HA. See [read replicas](https://learn.microsoft.com/en-us/azure/mysql/flexible-server/concepts-read-replicas).
- **Geo-restore:** Geo-redundant backups can support restore to another region
  when configured and supported. Test recovery procedures, application
  reconnection, recovery time, and acceptable data loss in advance.

## High Available (HA) Servers

HA provisions a primary and a standby in the same region, either in the same
zone or in different zones. The standby is not available for reads. Compute and
storage are charged for both servers; backup and other charges depend on the
configuration. Review [current pricing](https://azure.microsoft.com/en-us/pricing/details/mysql/)
and the HA documentation for your region.

| Zone-redundant HA architecture | Same-zone HA architecture |
| ---- | ---- | 
| ![image](https://github.com/user-attachments/assets/9ae8fa67-be98-4b27-a835-288eae4096f4) | ![image](https://github.com/user-attachments/assets/f037651c-b29a-4fad-942a-ecf95f8ec3d5) |

[From Microsoft Official documentation](https://learn.microsoft.com/en-us/azure/mysql/flexible-server/concepts-high-availability)

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
