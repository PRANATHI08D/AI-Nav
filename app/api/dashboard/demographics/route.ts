import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const breakdown = searchParams.get("breakdown") || "category"

  const demographicsData = {
    distribution: {
      byBackground: [
        { category: "First-Generation Learners", count: 56439, percentage: 45.0, successRate: 78.2 },
        { category: "Rural Background", count: 47660, percentage: 38.0, successRate: 74.1 },
        { category: "Urban Background", count: 77760, percentage: 62.0, successRate: 85.3 },
        { category: "Female Students", count: 52676, percentage: 42.0, successRate: 82.4 },
        { category: "Male Students", count: 72744, percentage: 58.0, successRate: 79.8 },
      ],
      byCaste: [
        { category: "SC/ST", count: 37626, percentage: 30.0, successRate: 76.1 },
        { category: "OBC", count: 27584, percentage: 22.0, successRate: 77.5 },
        { category: "General", count: 60210, percentage: 48.0, successRate: 85.1 },
      ],
      byState: [
        { state: "Uttar Pradesh", count: 18500, percentage: 14.7, successRate: 76.8 },
        { state: "Maharashtra", count: 15200, percentage: 12.1, successRate: 86.2 },
        { state: "Bihar", count: 12800, percentage: 10.2, successRate: 76.6 },
        { state: "West Bengal", count: 11200, percentage: 8.9, successRate: 84.8 },
        { state: "Rajasthan", count: 9800, percentage: 7.8, successRate: 83.7 },
        { state: "Others", count: 57920, percentage: 46.2, successRate: 81.4 },
      ],
    },
    trends: {
      diversityProgress: [
        { year: 2023, femaleParticipation: 35, ruralParticipation: 32, firstGenParticipation: 38 },
        { year: 2024, femaleParticipation: 39, ruralParticipation: 36, firstGenParticipation: 42 },
        { year: 2025, femaleParticipation: 42, ruralParticipation: 38, firstGenParticipation: 45 },
      ],
      inclusionMetrics: {
        aiBoostUsage: 89.2,
        fairnessImpact: 17.3,
        diversityImprovement: 23.1,
        equalOpportunityScore: 8.4,
      },
    },
    insights: [
      {
        category: "Rural Students",
        insight: "Rural students show 18% improvement in placement rates with AI assistance",
        impact: "high",
        recommendation: "Expand rural outreach programs and digital literacy initiatives",
      },
      {
        category: "Female Participation",
        insight: "Female participation in tech internships increased by 20% this year",
        impact: "medium",
        recommendation: "Continue women-in-tech initiatives and mentorship programs",
      },
      {
        category: "First-Gen Learners",
        insight: "First-generation learners benefit most from comprehensive support systems",
        impact: "high",
        recommendation: "Enhance mentorship and skill development programs for first-gen students",
      },
    ],
  }

  return NextResponse.json({
    success: true,
    data: demographicsData,
    breakdown,
    lastUpdated: new Date().toISOString(),
  })
}
