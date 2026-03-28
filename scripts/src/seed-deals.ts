import { db, dealsTable, activitiesTable } from "@workspace/db";

const deals = [
  {
    accountName: "Salesforce",
    stage: "Negotiation",
    dealValue: "285000.00",
    daysInStage: 18,
    healthScore: 72,
    lastActivity: new Date("2026-03-25"),
    aiFlag: "Strong",
    owner: "Alex Chen",
    closeDate: new Date("2026-04-30"),
    aiSummary:
      "Salesforce has been highly engaged over the last 3 weeks with 4 executive touchpoints. Legal has reviewed the contract draft and sent back minor redlines. The champion confirmed budget approval last week.",
    recommendedNextAction:
      "Schedule final executive alignment call to address the remaining contract redlines and lock in the April 30 close date before quarter end.",
  },
  {
    accountName: "Workday",
    stage: "Proposal",
    dealValue: "410000.00",
    daysInStage: 34,
    healthScore: 45,
    lastActivity: new Date("2026-03-10"),
    aiFlag: "At Risk",
    owner: "Priya Patel",
    closeDate: new Date("2026-05-15"),
    aiSummary:
      "Workday has gone silent for over 2 weeks since proposal submission. The economic buyer has not been looped in yet and a competing vendor was recently mentioned in the last call. Engagement has dropped significantly.",
    recommendedNextAction:
      "Re-engage the economic buyer directly with a personalized ROI summary and request a 30-minute call within the next 5 business days.",
  },
  {
    accountName: "HubSpot",
    stage: "Discovery",
    dealValue: "95000.00",
    daysInStage: 8,
    healthScore: 81,
    lastActivity: new Date("2026-03-27"),
    aiFlag: "Strong",
    owner: "Marcus Webb",
    closeDate: new Date("2026-06-01"),
    aiSummary:
      "HubSpot is actively engaged with multiple stakeholders participating in discovery calls. The VP of Revenue Ops personally attended last week's meeting and expressed strong interest in the automation capabilities.",
    recommendedNextAction:
      "Send a tailored discovery follow-up summarizing pain points discussed and propose a technical deep-dive with their IT team next week.",
  },
  {
    accountName: "Zendesk",
    stage: "Closed Won",
    dealValue: "175000.00",
    daysInStage: 0,
    healthScore: 95,
    lastActivity: new Date("2026-03-20"),
    aiFlag: "Strong",
    owner: "Alex Chen",
    closeDate: new Date("2026-03-20"),
    aiSummary:
      "Deal successfully closed. Zendesk signed the master agreement and initial onboarding session is scheduled for April 7. The champion has been very responsive throughout the process.",
    recommendedNextAction:
      "Hand off to Customer Success and schedule the kickoff call for April 7. Send a welcome gift and confirm the onboarding agenda.",
  },
  {
    accountName: "Shopify",
    stage: "Qualification",
    dealValue: "320000.00",
    daysInStage: 12,
    healthScore: 58,
    lastActivity: new Date("2026-03-22"),
    aiFlag: "Watch",
    owner: "Priya Patel",
    closeDate: new Date("2026-07-01"),
    aiSummary:
      "Shopify is evaluating 3 vendors simultaneously and has not yet identified an internal champion. Budget has been verbally confirmed but not formally allocated. The timeline may slip if a champion is not established soon.",
    recommendedNextAction:
      "Identify and cultivate a potential champion in the RevOps team. Offer an exclusive benchmark report to differentiate against competitors.",
  },
  {
    accountName: "Twilio",
    stage: "Negotiation",
    dealValue: "540000.00",
    daysInStage: 42,
    healthScore: 38,
    lastActivity: new Date("2026-03-05"),
    aiFlag: "At Risk",
    owner: "Jordan Kim",
    closeDate: new Date("2026-04-15"),
    aiSummary:
      "Twilio's procurement team has stalled negotiations for over 6 weeks citing budget reallocation concerns. The key contact went on leave and no replacement has been assigned. Deal is at serious risk of pushing to Q3.",
    recommendedNextAction:
      "Escalate to your VP to request an executive sponsor-to-sponsor call with Twilio leadership to unblock procurement and reassign a contact.",
  },
  {
    accountName: "Asana",
    stage: "Proposal",
    dealValue: "128000.00",
    daysInStage: 6,
    healthScore: 77,
    lastActivity: new Date("2026-03-26"),
    aiFlag: "Watch",
    owner: "Marcus Webb",
    closeDate: new Date("2026-05-30"),
    aiSummary:
      "Asana received the proposal this week and the champion indicated positive initial feedback. However, the CFO has requested a financial justification analysis before moving forward, which could add 2-3 weeks.",
    recommendedNextAction:
      "Prepare a comprehensive ROI and payback period analysis for the CFO's review. Offer to present it live to address questions in real time.",
  },
  {
    accountName: "Okta",
    stage: "Discovery",
    dealValue: "215000.00",
    daysInStage: 15,
    healthScore: 63,
    lastActivity: new Date("2026-03-18"),
    aiFlag: "Watch",
    owner: "Jordan Kim",
    closeDate: new Date("2026-06-15"),
    aiSummary:
      "Okta is interested but their procurement process is lengthy and bureaucratic. The security review requirement was flagged as a potential blocker. The champion is enthusiastic but lacks internal authority to accelerate.",
    recommendedNextAction:
      "Proactively share security certifications and compliance documentation to front-run the security review and reduce friction later.",
  },
  {
    accountName: "Stripe",
    stage: "Qualification",
    dealValue: "89000.00",
    daysInStage: 5,
    healthScore: 84,
    lastActivity: new Date("2026-03-27"),
    aiFlag: "Strong",
    owner: "Alex Chen",
    closeDate: new Date("2026-06-30"),
    aiSummary:
      "Stripe is a warm inbound with a clear use case. The Director of Finance reached out directly after seeing a case study. BANT is mostly qualified — budget confirmed, authority identified, need is explicit.",
    recommendedNextAction:
      "Move quickly to a discovery call this week and get a technical evaluation scheduled before month-end to maintain momentum.",
  },
  {
    accountName: "Notion",
    stage: "Proposal",
    dealValue: "155000.00",
    daysInStage: 22,
    healthScore: 41,
    lastActivity: new Date("2026-03-08"),
    aiFlag: "At Risk",
    owner: "Priya Patel",
    closeDate: new Date("2026-04-30"),
    aiSummary:
      "Notion has been unresponsive since the proposal was sent 3 weeks ago. The champion left the company and no alternative sponsor has emerged. Competing against an incumbent vendor who is offering significant discounts.",
    recommendedNextAction:
      "Research and reach out to the new head of operations at Notion as a replacement champion. Prepare a competitive differentiation briefing.",
  },
  {
    accountName: "Atlassian",
    stage: "Closed Lost",
    dealValue: "390000.00",
    daysInStage: 0,
    healthScore: 10,
    lastActivity: new Date("2026-03-15"),
    aiFlag: "At Risk",
    owner: "Marcus Webb",
    closeDate: new Date("2026-03-15"),
    aiSummary:
      "Deal was lost to a competitor offering a 40% lower price point. Post-mortem indicates price sensitivity was the primary factor. The champion was supportive but could not get budget approved at our price.",
    recommendedNextAction:
      "Log loss reason in CRM and schedule a win-loss interview with the champion to gather competitive intelligence for future opportunities.",
  },
  {
    accountName: "Figma",
    stage: "Negotiation",
    dealValue: "262000.00",
    daysInStage: 9,
    healthScore: 70,
    lastActivity: new Date("2026-03-24"),
    aiFlag: "Watch",
    owner: "Jordan Kim",
    closeDate: new Date("2026-05-01"),
    aiSummary:
      "Figma's legal team is reviewing the data processing agreement and has requested standard enterprise SLA modifications. The business sponsor is committed to the timeline but legal reviews typically take 2-3 weeks at Figma.",
    recommendedNextAction:
      "Connect your legal team with Figma's legal contact to expedite DPA review. Propose mutual legal office hours to resolve redlines faster.",
  },
];

const activityTemplates: Record<
  string,
  Array<{ type: string; date: Date; description: string }>
> = {
  Salesforce: [
    { type: "meeting", date: new Date("2026-03-25"), description: "Executive alignment call with VP of Sales and CRO. Discussed final pricing terms and contract timeline." },
    { type: "email", date: new Date("2026-03-20"), description: "Sent revised contract draft incorporating feedback from legal review. Highlighted 3 key changes made." },
    { type: "call", date: new Date("2026-03-14"), description: "Champion check-in call — confirmed budget approved by CFO. Champion enthusiastic about April close." },
    { type: "meeting", date: new Date("2026-03-07"), description: "Technical deep-dive with IT team. Completed security questionnaire live on the call." },
  ],
  Workday: [
    { type: "email", date: new Date("2026-03-10"), description: "Sent proposal follow-up asking for feedback. No response yet." },
    { type: "call", date: new Date("2026-03-03"), description: "Proposal presentation call. Procurement lead raised budget concerns and requested 2-week review period." },
    { type: "meeting", date: new Date("2026-02-22"), description: "Discovery session with RevOps team. Mapped pain points to platform capabilities." },
    { type: "email", date: new Date("2026-02-15"), description: "Sent introductory proposal draft for internal review before formal submission." },
  ],
  HubSpot: [
    { type: "meeting", date: new Date("2026-03-27"), description: "VP of Revenue Ops joined discovery call. Expressed strong interest in workflow automation features." },
    { type: "email", date: new Date("2026-03-24"), description: "Sent pre-meeting agenda and discovery questionnaire to all stakeholders." },
    { type: "call", date: new Date("2026-03-19"), description: "Initial discovery call with champion. Identified 4 key use cases and confirmed timeline." },
    { type: "email", date: new Date("2026-03-15"), description: "Responded to inbound inquiry with company overview and case studies from similar companies." },
  ],
  Zendesk: [
    { type: "email", date: new Date("2026-03-20"), description: "Contract executed. Sent DocuSign confirmation and onboarding welcome package." },
    { type: "call", date: new Date("2026-03-18"), description: "Final negotiation call. Agreed on payment terms and SLA parameters." },
    { type: "meeting", date: new Date("2026-03-12"), description: "Legal review meeting to finalize data processing agreement and security addendum." },
    { type: "email", date: new Date("2026-03-05"), description: "Sent final contract for review. Requested signature by March 20 to meet quarter-end." },
  ],
  Shopify: [
    { type: "meeting", date: new Date("2026-03-22"), description: "Multi-vendor demo day. Shopify compared 3 solutions simultaneously. Our team presented integration capabilities." },
    { type: "call", date: new Date("2026-03-16"), description: "Qualification call confirmed verbal budget approval. Champion mentioned 2 competing vendors also in evaluation." },
    { type: "email", date: new Date("2026-03-10"), description: "Sent ROI calculator and customer reference list tailored to e-commerce use cases." },
    { type: "call", date: new Date("2026-03-04"), description: "Discovery call — identified pain points around manual reporting and lack of real-time visibility." },
  ],
  Twilio: [
    { type: "email", date: new Date("2026-03-05"), description: "Followed up with procurement asking for update on contract review. No response." },
    { type: "call", date: new Date("2026-02-18"), description: "Negotiation call — Twilio requested 15% additional discount citing budget cuts. Counter-offered with value add." },
    { type: "meeting", date: new Date("2026-02-10"), description: "Executive sponsor call. Good alignment on value but procurement mentioned potential budget reallocation." },
    { type: "email", date: new Date("2026-02-01"), description: "Submitted revised pricing proposal with enterprise tier benefits after champion's feedback." },
  ],
  Asana: [
    { type: "email", date: new Date("2026-03-26"), description: "Champion responded positively to proposal. Mentioned CFO will need financial justification before approval." },
    { type: "call", date: new Date("2026-03-23"), description: "Proposal walkthrough call with champion and 2 directors. Good engagement and questions on implementation timeline." },
    { type: "email", date: new Date("2026-03-20"), description: "Sent formal proposal document with 3 pricing tiers and implementation roadmap." },
    { type: "meeting", date: new Date("2026-03-17"), description: "Final discovery session to validate requirements before proposal submission." },
  ],
  Okta: [
    { type: "email", date: new Date("2026-03-18"), description: "Sent discovery follow-up with security FAQ document to address compliance questions raised on call." },
    { type: "call", date: new Date("2026-03-15"), description: "Discovery call flagged mandatory security review as a prerequisite. Champion supportive but noted process is slow." },
    { type: "meeting", date: new Date("2026-03-08"), description: "Initial discovery workshop with IT and Security teams to understand requirements." },
    { type: "email", date: new Date("2026-03-01"), description: "Sent company introduction and SOC 2 Type II certification documentation after inbound inquiry." },
  ],
  Stripe: [
    { type: "call", date: new Date("2026-03-27"), description: "Initial qualification call with Director of Finance. Strong fit confirmed — mentioned budget is pre-approved." },
    { type: "email", date: new Date("2026-03-24"), description: "Responded to inbound inquiry within 2 hours. Sent case study and availability for discovery call." },
    { type: "email", date: new Date("2026-03-22"), description: "Inbound lead from website — Director of Finance cited case study as trigger for reaching out." },
    { type: "call", date: new Date("2026-03-25"), description: "Follow-up call to confirm stakeholders and schedule technical evaluation for next week." },
  ],
  Notion: [
    { type: "email", date: new Date("2026-03-08"), description: "Third follow-up email to champion. Still no response. Champion may have left the company." },
    { type: "email", date: new Date("2026-03-01"), description: "Second follow-up after proposal submission. Champion acknowledged receipt but said internal review is ongoing." },
    { type: "call", date: new Date("2026-02-22"), description: "Proposal presentation call. Champion was positive but mentioned the incumbent vendor offered significant discounts." },
    { type: "email", date: new Date("2026-02-20"), description: "Sent comprehensive proposal including competitive differentiation section and 3-year TCO analysis." },
  ],
  Atlassian: [
    { type: "email", date: new Date("2026-03-15"), description: "Received formal rejection email. Loss reason: price — competitor offered 40% lower for similar feature set." },
    { type: "call", date: new Date("2026-03-12"), description: "Final negotiation call. Could not reach agreement on pricing. Budget cap was 30% below our minimum." },
    { type: "meeting", date: new Date("2026-03-05"), description: "Procurement meeting with 3 stakeholders. Positive on solution fit but significant price objection raised." },
    { type: "email", date: new Date("2026-02-28"), description: "Submitted best-and-final offer with enterprise discount package. Champion expressed concern about CFO approval." },
  ],
  Figma: [
    { type: "email", date: new Date("2026-03-24"), description: "Legal team sent back DPA with 7 requested modifications. Most are standard enterprise terms." },
    { type: "call", date: new Date("2026-03-21"), description: "Business review call — champion confirmed timeline commitment. Said legal review is the only remaining gate." },
    { type: "meeting", date: new Date("2026-03-14"), description: "Contract kickoff meeting with business sponsor and legal contact. Explained DPA review process." },
    { type: "email", date: new Date("2026-03-10"), description: "Sent master agreement and data processing agreement for legal review. Expected 2-3 week turnaround." },
  ],
};

async function main() {
  console.log("Seeding deals...");

  await db.delete(activitiesTable);
  await db.delete(dealsTable);

  const inserted = await db.insert(dealsTable).values(deals).returning({ id: dealsTable.id, accountName: dealsTable.accountName });

  for (const deal of inserted) {
    const template = activityTemplates[deal.accountName];
    if (template) {
      await db.insert(activitiesTable).values(
        template.map((a) => ({
          dealId: deal.id,
          type: a.type,
          date: a.date,
          description: a.description,
        }))
      );
    }
  }

  console.log(`Seeded ${inserted.length} deals with activities.`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
