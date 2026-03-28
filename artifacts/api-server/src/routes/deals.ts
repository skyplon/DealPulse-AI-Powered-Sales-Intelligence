import { Router, type IRouter } from "express";
import { db, dealsTable, activitiesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  ListDealsQueryParams,
  ListDealsResponse,
  GetDealParams,
  GetDealResponse,
  GetKpisResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/deals", async (req, res) => {
  const queryResult = ListDealsQueryParams.safeParse(req.query);
  if (!queryResult.success) {
    res.status(400).json({ error: "Invalid query parameters" });
    return;
  }

  const { stage, aiFlag } = queryResult.data;

  const conditions = [];
  if (stage) conditions.push(eq(dealsTable.stage, stage));
  if (aiFlag) conditions.push(eq(dealsTable.aiFlag, aiFlag));

  const deals = await db
    .select({
      id: dealsTable.id,
      accountName: dealsTable.accountName,
      stage: dealsTable.stage,
      dealValue: dealsTable.dealValue,
      daysInStage: dealsTable.daysInStage,
      healthScore: dealsTable.healthScore,
      lastActivity: dealsTable.lastActivity,
      aiFlag: dealsTable.aiFlag,
      owner: dealsTable.owner,
      closeDate: dealsTable.closeDate,
    })
    .from(dealsTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined);

  const mapped = deals.map((d) => ({
    id: d.id,
    accountName: d.accountName,
    stage: d.stage,
    dealValue: Number(d.dealValue),
    daysInStage: d.daysInStage,
    healthScore: d.healthScore,
    lastActivity: d.lastActivity.toISOString(),
    aiFlag: d.aiFlag as "At Risk" | "Strong" | "Watch",
    owner: d.owner,
    closeDate: d.closeDate.toISOString(),
  }));

  const data = ListDealsResponse.parse({ deals: mapped, total: mapped.length });
  res.json(data);
});

router.get("/deals/:id", async (req, res) => {
  const paramsResult = GetDealParams.safeParse({ id: Number(req.params.id) });
  if (!paramsResult.success) {
    res.status(400).json({ error: "Invalid deal ID" });
    return;
  }

  const { id } = paramsResult.data;

  const [deal] = await db
    .select()
    .from(dealsTable)
    .where(eq(dealsTable.id, id));

  if (!deal) {
    res.status(404).json({ error: "Deal not found" });
    return;
  }

  const activities = await db
    .select()
    .from(activitiesTable)
    .where(eq(activitiesTable.dealId, id))
    .orderBy(activitiesTable.date)
    .limit(4);

  const data = GetDealResponse.parse({
    id: deal.id,
    accountName: deal.accountName,
    dealValue: Number(deal.dealValue),
    closeDate: deal.closeDate.toISOString(),
    owner: deal.owner,
    stage: deal.stage,
    healthScore: deal.healthScore,
    aiFlag: deal.aiFlag,
    aiSummary: deal.aiSummary,
    recommendedNextAction: deal.recommendedNextAction,
    activityTimeline: activities.map((a) => ({
      type: a.type as "call" | "email" | "meeting",
      date: a.date.toISOString(),
      description: a.description,
    })),
  });

  res.json(data);
});

router.get("/kpis", async (req, res) => {
  const deals = await db.select().from(dealsTable);

  const totalPipeline = deals.reduce((sum, d) => sum + Number(d.dealValue), 0);
  const dealsAtRisk = deals.filter((d) => d.aiFlag === "At Risk").length;
  const avgDaysToClose =
    deals.length > 0
      ? deals.reduce((sum, d) => sum + d.daysInStage, 0) / deals.length
      : 0;

  const closedWon = deals.filter((d) => d.stage === "Closed Won").length;
  const closedLost = deals.filter((d) => d.stage === "Closed Lost").length;
  const totalClosed = closedWon + closedLost;
  const winRate = totalClosed > 0 ? (closedWon / totalClosed) * 100 : 0;

  const data = GetKpisResponse.parse({
    totalPipeline,
    dealsAtRisk,
    avgDaysToClose: Math.round(avgDaysToClose),
    winRate: Math.round(winRate),
  });

  res.json(data);
});

export default router;
