/**
 * Mock Data - Seed data for campaigns
 */

export const mockCampaigns = [
  {
    id: "1",
    title: "Q4 Holiday Outreach",
    description: "Holiday campaign targeting enterprise customers with gift card incentives",
    asset: {
      type: "image",
      src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    },
    startDate: "2024-10-15",
    endDate: "2024-11-30",
    rewards: [
      {
        id: "r1",
        trigger: "scan",
        label: "QR Code Scan",
        amount: 5,
        limit: 1000,
        claimed: 342,
      },
      {
        id: "r2",
        trigger: "video_watched",
        label: "Video Watched (>75%)",
        amount: 10,
        limit: 500,
        claimed: 128,
      },
      {
        id: "r3",
        trigger: "form_submitted",
        label: "Form Submission",
        amount: 15,
        limit: 300,
        claimed: 89,
      },
    ],
    targetAudience: {
      geo: ["US", "Canada"],
      industries: ["SaaS", "Fintech", "Healthcare"],
      companySize: "50-500",
      jobTitles: ["Marketing Ops", "Demand Gen", "VP Marketing"],
    },
    budget: 40000,
    published: true,
    createdAt: "2024-10-01T10:00:00Z",
    updatedAt: "2024-10-18T14:30:00Z",
  },
  {
    id: "2",
    title: "Product Webinar Series",
    description: "Drive webinar attendance with gift card rewards",
    asset: {
      type: "image",
      src: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
    },
    startDate: "2024-11-01",
    endDate: "2024-12-31",
    rewards: [
      {
        id: "r4",
        trigger: "scan",
        label: "QR Code Scan",
        amount: 5,
        limit: 2000,
        claimed: 567,
      },
      {
        id: "r5",
        trigger: "webinar_attended",
        label: "Webinar Attendance",
        amount: 25,
        limit: 200,
        claimed: 45,
      },
    ],
    targetAudience: {
      geo: ["US"],
      industries: ["SaaS", "Tech"],
      companySize: "10-1000",
      jobTitles: ["CTO", "VP Engineering", "Engineering Manager"],
    },
    budget: 50000,
    published: true,
    createdAt: "2024-10-10T09:00:00Z",
    updatedAt: "2024-10-15T11:20:00Z",
  },
  {
    id: "3",
    title: "Referral Pilot Program",
    description: "Test referral program with early adopters",
    asset: {
      type: "image",
      src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    },
    startDate: "2024-12-01",
    endDate: "2025-01-31",
    rewards: [
      {
        id: "r6",
        trigger: "referral_sent",
        label: "Referral Sent",
        amount: 10,
        limit: 500,
        claimed: 0,
      },
      {
        id: "r7",
        trigger: "referral_converted",
        label: "Referral Converted",
        amount: 50,
        limit: 100,
        claimed: 0,
      },
    ],
    targetAudience: {
      geo: ["US"],
      industries: ["All"],
      companySize: "All",
      jobTitles: ["All"],
    },
    budget: 10000,
    published: false,
    createdAt: "2024-10-20T15:00:00Z",
    updatedAt: "2024-10-20T15:00:00Z",
  },
];

export const mockClaims = [
  {
    id: "c1",
    campaignId: "1",
    userId: "user-1",
    rewardId: "r1",
    claimedAt: "2024-10-18T10:30:00Z",
    status: "fulfilled",
  },
  {
    id: "c2",
    campaignId: "1",
    userId: "user-2",
    rewardId: "r2",
    claimedAt: "2024-10-18T11:15:00Z",
    status: "pending",
  },
];
