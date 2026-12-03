# Azure SRE Agent: Your AI Teammate for Reliable Operations

> **Turn scattered alerts, logs, and deployment history into a clearer path from incident to action.**
>
> Azure SRE Agent helps operations teams investigate issues, reduce repetitive work, and respond with the right human oversight. It complements your engineers and existing observability tools; it does not replace your incident commander or guarantee a root cause.

[Explore Azure SRE Agent](https://learn.microsoft.com/en-us/azure/sre-agent/) | [Create an agent](https://learn.microsoft.com/en-us/azure/sre-agent/create-and-set-up) | [Try an investigation](https://learn.microsoft.com/en-us/azure/sre-agent/first-investigation) | [Review pricing](https://learn.microsoft.com/en-us/azure/sre-agent/pricing-billing)

---

## Why it matters

When an application slows down, the on-call engineer may need to switch between alerts, dashboards, logs, source control, and incident tickets. Each handoff costs time and context. Azure SRE Agent brings connected operational information into an AI-assisted investigation so teams can focus on restoring service.

| Value | What it can mean for your team |
| --- | --- |
| **Faster incident triage** | Gather relevant telemetry and recent changes to help engineers form and test hypotheses sooner. |
| **Less operational toil** | Use configured incident response and scheduled workflows to automate repeatable investigation and reporting tasks. |
| **More consistent handoffs** | Summaries, evidence, and retained investigation context help the next engineer understand what happened. |
| **Grounded recommendations** | Correlate available logs, metrics, resource information, and connected source code rather than relying on a single signal. |
| **Human-controlled action** | Use review mode, role-based access, and tool policies to govern what the agent can do. |

Results depend on the quality of connected data, configuration, permissions, and human review. Measure outcomes in your own environment rather than assuming a guaranteed reduction in recovery time.

## How it works

```mermaid
flowchart LR
    U["Engineer asks a question"] --> A["Azure SRE Agent"]
    I["Incident or scheduled task"] --> A
    M["Azure Monitor<br/>logs, metrics, alerts"] --> A
    C["Connected source code<br/>and deployment context"] --> A
    K["Runbooks and<br/>prior context"] --> A
    A --> E["Correlate signals<br/>and summarize evidence"]
    E --> R["Recommend a mitigation"]
    R --> G{"Run mode, permissions<br/>and tool policies"}
    G -->|Review| H["Authorized administrator<br/>reviews applicable actions"]
    G -->|Autonomous and permitted| X["Execute configured action"]
    H -->|Approved and permitted| X
    E --> T["Incident update and<br/>operational follow-up"]
```

*Conceptual flow. Available data, integrations, and actions depend on your setup. Review mode does not require approval for every non-infrastructure action; apply tool policies and hooks as appropriate.*

1. **Start:** An engineer asks a question, or a configured alert or schedule triggers a workflow.
2. **Gather context:** The agent uses connected telemetry, resource information, source code, runbooks, and prior context that it is authorized to access.
3. **Investigate:** It correlates available signals and presents evidence, a possible cause, and recommended next steps.
4. **Act within guardrails:** Depending on the response plan, permissions, and policies, it can propose or execute a permitted mitigation.
5. **Learn and improve:** Engineers validate the outcome, document the resolution, and refine runbooks and controls.

### Microsoft product screenshots

**From a question to an investigation**

[![Azure SRE Agent investigating an application issue using connected source code.](https://learn.microsoft.com/en-us/azure/sre-agent/media/first-investigation/agent-investigating-1.png)](https://learn.microsoft.com/en-us/azure/sre-agent/first-investigation)

**Start with a natural-language question**

[![Azure SRE Agent chat with a request to investigate a broken cart API.](https://learn.microsoft.com/en-us/azure/sre-agent/media/first-investigation/chat-asking-about-issue.png)](https://learn.microsoft.com/en-us/azure/sre-agent/first-investigation)

*Screenshots: Microsoft Learn, [Run your first investigation](https://learn.microsoft.com/en-us/azure/sre-agent/first-investigation). Interface and capabilities can change.*

## Example: investigate an unhealthy web application

Imagine an Azure-hosted application begins returning HTTP 5xx errors after a deployment:

1. An Azure Monitor alert or an engineer identifies the increase in failures.
2. With the relevant connections in place, the agent examines application telemetry and recent changes.
3. It presents a hypothesis, supporting evidence, and a proposed mitigation, such as investigating a dependency or reverting a problematic deployment.
4. The on-call team validates the evidence and approves any applicable infrastructure action in **Review** mode.
5. The team checks service health, records the outcome, and updates the runbook.

This is an illustrative scenario, not a promise that the agent will identify the cause or perform a particular action. Your team remains responsible for confirming the diagnosis and impact.

## Governance: start with people in control

| Control | Recommended starting point |
| --- | --- |
| **Identity and scope** | Grant the agent only the access it needs. Start with a nonproduction resource group and review the exact roles assigned by the setup wizard. |
| **Run mode** | Explicitly select **Review** for each pilot incident response plan and scheduled task. Review mode requires an SRE Agent Administrator to approve applicable Azure infrastructure write actions. |
| **Other tools** | Review mode is not a blanket approval gate: actions such as email, Teams messages, or external queries can follow their own policy. Use [tool access policies](https://learn.microsoft.com/en-us/azure/sre-agent/tool-access-policies) and [hooks](https://learn.microsoft.com/en-us/azure/sre-agent/agent-hooks) where needed. |
| **Autonomous actions** | Enable only for specific, well-tested workflows after risk review. Permissions and tool policies still apply. |
| **Audit and privacy** | Review [audit options](https://learn.microsoft.com/en-us/azure/sre-agent/audit-agent-actions), connected data, data handling, and your organization's retention requirements. |

> [!IMPORTANT]
> The agent-level fallback may be Review, but Microsoft documents **Autonomous** as the default for new response plans and scheduled tasks. Check and explicitly set the mode for each workflow; do not rely on an assumed default. See [run modes](https://learn.microsoft.com/en-us/azure/sre-agent/run-modes).

[![Microsoft diagram comparing review and autonomous modes.](https://learn.microsoft.com/en-us/azure/sre-agent/media/run-modes/run-modes-comparison.svg)](https://learn.microsoft.com/en-us/azure/sre-agent/run-modes)

*Diagram: Microsoft Learn, [Run modes](https://learn.microsoft.com/en-us/azure/sre-agent/run-modes).*

## Try it: a guided, low-risk demo

**Goal:** Explore how the agent helps investigate a test application's health without making an unreviewed production change.

### Before you begin

- Use an Azure subscription and a nonproduction application or test environment with useful telemetry.
- Creating the agent requires **Owner**, or **Contributor** plus **User Access Administrator**, on its subscription or resource group. Adding Azure resource scopes has additional role-assignment requirements; see [prerequisites](https://learn.microsoft.com/en-us/azure/sre-agent/create-and-set-up#prerequisites).
- Confirm supported regions, network access, organizational approval, and [pricing](https://learn.microsoft.com/en-us/azure/sre-agent/pricing-billing) before deployment.
- Have a relevant Application Insights or Log Analytics source and, optionally, a source repository and runbook ready. Connect only data you are authorized to share with the agent.

### Set up and investigate

1. Open [Azure SRE Agent](https://sre.azure.com), sign in, and select **Create agent**. Choose the subscription, resource group, name, region, model provider, and Application Insights option. Review the configuration before creating it.
2. In setup, connect a telemetry source and optionally the application's repository. Add Azure resource access only if needed; select the narrowest appropriate scope and review the roles shown.
3. Start a new chat and ask:

   ```text
   Investigate HTTP 5xx errors for <test application> in <resource group>
   over the last 60 minutes. Summarize the evidence, relevant recent changes,
   possible causes, and recommended next steps. Do not make changes.
   ```

4. Review the cited sources and timestamps. Compare the findings with your monitoring tools and verify that the agent did not make changes.
5. Optionally connect an incident platform and configure a test response plan in **Review** mode. Send a test incident using the [official tutorial](https://learn.microsoft.com/en-us/azure/sre-agent/tutorial-incident-response); check for overlapping plans to avoid duplicate investigations.
6. If testing an actual mitigation, use only a safe nonproduction scenario, verify its impact and required permissions, and have an authorized administrator review the action. Validate service health afterward.

### What to measure

Compare similar incidents before and during the pilot: time to first useful investigation, time to mitigation, evidence quality, number of manual handoffs, and engineer feedback. Track agent and connected-service costs alongside benefits. A small sample may not demonstrate causation.

### Cost and cleanup

Azure SRE Agent has always-on and usage-based charges; connected Azure services can also incur costs. Microsoft documents an evaluation offer for eligible new customers, but verify current terms. Stopping an agent does **not** stop its always-on charges; deletion stops agent billing. After the demo, review resources, connectors, and role assignments with their owners and remove only those no longer needed, following your organization's procedures. See [pricing and billing](https://learn.microsoft.com/en-us/azure/sre-agent/pricing-billing) and [manage permissions](https://learn.microsoft.com/en-us/azure/sre-agent/manage-permissions).

## Explore further

- [Azure SRE Agent overview](https://learn.microsoft.com/en-us/azure/sre-agent/overview)
- [Create and set up an agent](https://learn.microsoft.com/en-us/azure/sre-agent/create-and-set-up)
- [Incident response tutorial](https://learn.microsoft.com/en-us/azure/sre-agent/tutorial-incident-response)
- [Run modes and approvals](https://learn.microsoft.com/en-us/azure/sre-agent/run-modes)
- [Security and trust](https://learn.microsoft.com/en-us/azure/sre-agent/security-overview) and [data privacy](https://learn.microsoft.com/en-us/azure/sre-agent/data-privacy)
- [Pricing and billing](https://learn.microsoft.com/en-us/azure/sre-agent/pricing-billing) and [supported regions](https://learn.microsoft.com/en-us/azure/sre-agent/supported-regions)

> This community demo is educational. Refer to Microsoft documentation for current features, availability, pricing, and security guidance.
