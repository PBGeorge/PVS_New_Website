# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Business and IT decision-makers at small and mid-sized organisations in Europe (and remote) who run on Microsoft 365. They come to the site to judge whether Power Vantage Solutions can take a manual process (onboarding, support, invoices, approvals) and turn it into a working agent or automation, and then to book a discovery call.

## Product Purpose
Power Vantage Solutions is a specialist consultancy. It builds AI agents in Microsoft Copilot Studio and brings generative AI into real business workflows, backed by Power Apps, Power Automate and Power Platform governance. Success for the site: a qualified visitor sends the contact form or books a free discovery call.

## Positioning
One partner for both the AI agent and the Microsoft platform underneath it: the agent, the flows, the apps, the data in Dataverse and the governance, delivered end-to-end and handed over so the client's team can run it.

## Operating Context
Clients live in Microsoft 365: Teams, Outlook, SharePoint, Entra ID, Dataverse, Dynamics 365, Power BI. Agents meet people in Teams, website chat and WhatsApp. Delivery follows Discover, Design, Build & integrate, Support & scale.

## Capabilities and Constraints
Services: Copilot Studio agents, AI integrations (Azure OpenAI, AI Builder), Power Automate, Power Apps, platform strategy (CoE, governance, ALM, training).

Solutions (confirmed 2026-11-30):
- **Employee Lifecycle Automation** (renamed 2026-11-30 from "Joiners, Movers, Leavers / JML", a mostly UK term, for a wider international audience; stages are Onboarding, Role change, Offboarding; JML is mentioned once on the page for UK search). A secondary offering, not the site's main focus: a compact teaser on home, full detail at `/solutions/employee-lifecycle/`. A custom build per client, not a packaged product. The process is built around each client's HR system and IT estate: account creation, access and licence changes on role moves, and offboarding.
- **Approval Workflows** (added 2026-11-30, at `/solutions/approvals/`). Unlike Employee Lifecycle, a packaged product line: three independent products, Leave, Expense and Purchase Approvals, each its own data store and Power Platform solution, sold separately. The data store is not fixed (SharePoint today, others possible), so the site never names one (owner decision 2026-11-30). Runs on the client's existing Microsoft 365 with standard connectors: no premium licence, no per-user fee. Approvers decide from a card in Teams; Outlook actionable emails are not promised. Up to two approval stages, no FX conversion, leave days entered by the requester. Source of truth: the ApprovalFlow project docs. No prices on the site (owner decision 2026-11-30).
- All solutions live at `/solutions/`; more will be added. Current list: the existing use cases reframed: customer support agent, internal knowledge assistant, document and invoice processing.

Technical: static HTML + CSS + vanilla JS, deployed through cPanel Git (`.cpanel.yml`). Contact form posts to `submit.php` (MySQL + SMTP). English only. Local preview runs through `server.py` on port 3000 (PHP does not run locally).

## Brand Commitments
Name: Power Vantage Solutions. Logo: `logo.png`, two interlocking rounded links shading from blue through teal to gold. Contact: hello@powervantagesolutions.com. Area served: Europe & remote.

## Evidence on Hand
No client names, testimonials, case studies, metrics or pricing exist. Do not invent them. Chat and flow examples on the site are illustrative and must read as simulated.

## Product Principles
- Show the process working, not adjectives about it.
- Every promise maps to a Microsoft tool the client already owns.
- Plain business language; technical names only where the buyer recognises them.
- The free discovery call is the one primary action.
