/**
 * MSW Mock Handlers - API route handlers for development
 *
 * Note: MSW v2 uses http instead of rest. Update imports if using MSW v1.
 */

import { http, HttpResponse } from "msw";
import { mockCampaigns, mockClaims } from "./mockData";

let campaigns = [...mockCampaigns];
let claims = [...mockClaims];

// Helper to simulate delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// MSW intercepts both relative and absolute URLs
// Use pattern matching for better compatibility
const API_BASE = process.env.REACT_APP_API_URL || "/api";

export const handlers = [
  // GET /campaigns - List all campaigns (public)
  // Match both /api/campaigns and http://localhost:3001/api/campaigns
  http.get(/\/api\/campaigns(\?.*)?$/, async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const published = url.searchParams.get("published");

    let filtered = campaigns;
    if (published === "true") {
      filtered = campaigns.filter((c) => c.published);
    }

    return HttpResponse.json(filtered);
  }),

  // GET /campaigns/:id - Get single campaign
  http.get(/\/api\/campaigns\/([^/]+)$/, async ({ params, request }) => {
    await delay(200);
    const url = new URL(request.url);
    const pathParts = url.pathname.split("/");
    const id = pathParts[pathParts.length - 1];
    const campaign = campaigns.find((c) => c.id === id);

    if (!campaign) {
      return HttpResponse.json({ error: "Campaign not found" }, { status: 404 });
    }

    return HttpResponse.json(campaign);
  }),

  // POST /campaigns - Create new campaign
  http.post(/\/api\/campaigns$/, async ({ request }) => {
    await delay(500);
    const body = await request.json();
    const newCampaign = {
      ...body,
      id: String(campaigns.length + 1),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      rewards: body.rewards || [],
    };

    campaigns.push(newCampaign);
    return HttpResponse.json(newCampaign, { status: 201 });
  }),

  // PUT /campaigns/:id - Update campaign
  http.put(/\/api\/campaigns\/([^/]+)$/, async ({ request }) => {
    await delay(400);
    const url = new URL(request.url);
    const pathParts = url.pathname.split("/");
    const id = pathParts[pathParts.length - 1];
    const body = await request.json();
    const index = campaigns.findIndex((c) => c.id === id);

    if (index === -1) {
      return HttpResponse.json({ error: "Campaign not found" }, { status: 404 });
    }

    campaigns[index] = {
      ...campaigns[index],
      ...body,
      updatedAt: new Date().toISOString(),
    };

    return HttpResponse.json(campaigns[index]);
  }),

  // DELETE /campaigns/:id - Delete campaign
  http.delete(/\/api\/campaigns\/([^/]+)$/, async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const pathParts = url.pathname.split("/");
    const id = pathParts[pathParts.length - 1];
    const index = campaigns.findIndex((c) => c.id === id);

    if (index === -1) {
      return HttpResponse.json({ error: "Campaign not found" }, { status: 404 });
    }

    campaigns.splice(index, 1);
    return HttpResponse.json({ message: "Campaign deleted" });
  }),

  // POST /campaigns/:id/claim - Claim a reward
  http.post(/\/api\/campaigns\/([^/]+)\/claim$/, async ({ request }) => {
    await delay(600);
    const url = new URL(request.url);
    const pathParts = url.pathname.split("/");
    const id = pathParts[pathParts.length - 2]; // id is before /claim
    const body = await request.json();
    const { rewardId } = body;

    const campaign = campaigns.find((c) => c.id === id);
    if (!campaign) {
      return HttpResponse.json({ error: "Campaign not found" }, { status: 404 });
    }

    const reward = campaign.rewards.find((r) => r.id === rewardId);
    if (!reward) {
      return HttpResponse.json({ error: "Reward not found" }, { status: 404 });
    }

    if (reward.claimed >= reward.limit) {
      return HttpResponse.json({ error: "Reward limit reached" }, { status: 400 });
    }

    reward.claimed += 1;
    const claim = {
      id: `c${claims.length + 1}`,
      campaignId: id,
      rewardId,
      userId: "anonymous",
      claimedAt: new Date().toISOString(),
      status: "pending",
    };

    claims.push(claim);
    return HttpResponse.json(claim, { status: 201 });
  }),
];
