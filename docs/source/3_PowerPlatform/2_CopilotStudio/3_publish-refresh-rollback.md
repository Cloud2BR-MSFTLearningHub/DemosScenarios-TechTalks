# Copilot Studio publish, refresh, versions, and rollback

**Purpose:** Explain why publishing again creates a new published version even
when no visible content changed, what users see in each connected channel, and
how to plan a safe rollback.

<p align="center">
  <img src="./images/copilot-studio-publish-refresh-rollback.png"
       alt="Copilot Studio publish refresh and rollback flow"
       width="900">
</p>

*Figure 1 - Publish moves the current draft to a live channel snapshot.*

## Why republishing creates a new version

Publishing creates a live version of the current draft. Copilot Studio
increments the published version with each publish. In this example:

```text
1.0.0 -> 1.0.1 -> 1.0.2
```

The version number is automatic. You do not need to manually enter or
increment it in the Publish flow. The community answer described in the
references confirms this behavior, and the Microsoft documentation explains
that a new publish replaces the previous published version.

Publishing again also refreshes the deployment metadata and connected-channel
configuration, even when the draft text appears unchanged. A republish can be
appropriate after:

- A configuration or channel setting changed.
- A connector, knowledge source, dependency, or environment setting changed.
- A failed or partial publish needs to be retried.
- The tenant or environment needs a clean redeployment for validation.
- You want to create a new recorded live snapshot for change control.

Changes remain in draft until they are published. Test the draft in Preview,
publish, then test the live experience through the configured channels.

## What users see

Publishing applies to all connected channels. A previously published version
remains the live version until the publish completes successfully.

- Existing conversations may continue in the session they started.
- In persistent channels, start a new session or use `start over` to test the
  latest content promptly.
- Some channels can take time to reflect a published update. Microsoft
  guidance describes up to an hour for persistent channel behavior before the
  latest content is available to the next user message.
- The demo website is for testing and stakeholder feedback, not production use.

<p align="center">
  <img src="./images/copilot-studio-publish-inspect-compare.png"
       alt="Published live version compared with draft and solution history"
       width="900">
</p>

*Figure 2 - Separate the live publish, draft changes, and solution operations.*

## Where to see the published version

Open the agent in Copilot Studio and use the **Publish** tab or published-agent
details to identify the current live release. It can distinguish:

- Published/live version
- Unpublished draft changes
- Channel status
- Publish success or failure

The Publish tab is useful for live-release confirmation. It does not replace
change-control documentation or archived solution packages.

## Solution history

Power Apps Solutions can show solution import, export, upgrade, uninstall, and
other operations through **Solutions > [solution] > See history**. A history row
contains the solution version, publisher, operation, suboperation, status, and
timestamps.

Important details:

- Solution history is operation history. It is not guaranteed to retain a
  complete, downloadable copy of each agent's previous content.
- Solution history records are automatically deleted after about 180 days.
- The solution package and its dependencies determine whether a rollback is
  realistic.
- Channel details and some bot properties do not necessarily transfer or export.

<p align="center">
  <img src="./images/copilot-studio-rollback-runbook.png"
       alt="Copilot Studio controlled rollback runbook"
       width="900">
</p>

*Figure 3 - Use controlled artifacts and tests rather than relying on publish alone.*

## Rollback approach

Do not assume that republishing is a rollback. It creates a new live snapshot
from the current draft.

Use this rollback sequence for a managed or production environment:

1. Pause changes and capture the incident, affected channels, timestamps, logs,
   screenshots, and user impact.
2. Identify a known-good solution export or pipeline artifact. Confirm it was
   intended for the target environment and includes required dependencies.
3. Confirm the solution version, environment variables, connections,
   connectors, flows, knowledge sources, and publisher.
4. Back up the current production solution or record a pipeline snapshot.
5. Import or restore the known-good package using the organization's controlled
   deployment process. Use a new solution version or the platform-supported
   upgrade/rollback method.
6. Publish and test in Preview and each affected channel.
7. Record the rollback version, source artifact, validation results, and
   incident status.

If no known-good package or export exists, recovery may require manually
rebuilding or restoring the draft and components. Test before republishing.
Confirm any destructive or data-affecting rollback steps with the environment
owner and change-management process.

## Demonstration checklist

- [ ] Open an agent and confirm the draft-versus-live state.
- [ ] Publish a change and record the automatic version.
- [ ] Publish again without visible content changes.
- [ ] Verify why the publish created a fresh live snapshot.
- [ ] Record the channel status and test an existing or new session.
- [ ] Locate the solution history for import/export operations.
- [ ] Identify the last known-good solution package or pipeline artifact.
- [ ] Test the known-good artifact in a nonproduction environment.
- [ ] Back up the current production state before rollback.
- [ ] Publish and validate the restored agent in each channel.

<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Key concepts - Publish and deploy your agent](https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-fundamentals-publish-channels)
- [Publish an agent](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/publication-publish-agent)
- [Export and import agents using solutions](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-solutions-import-export)
- [View the history of a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solution-history)
- [How to update the version number of an agent](https://community.powerplatform.com/forums/thread/details/?threadid=7bfd5d6c-f329-f011-8c4e-7c1e520dbb77)

</details>