import { NextResponse } from "next/server"

// Mock analytics data for government dashboard
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const period = searchParams.get("period") || "6months"
  const state = searchParams.get("state") || "all"

  // Mock data based on parameters
  const analyticsData = {
    overview: {
      totalStudents: 125420,
      activeInternships: 8945,
      successfulPlacements: 94230,
      partnerCompanies: 2340,
      averageStipend: 14500,
      completionRate: 87.3,
      growthRate: 12.5,
    },
    trends: {
      placements: [
        { month: "Jan", placements: 6800, applications: 8200, successRate: 82.9 },
        { month: "Feb", placements: 7200, applications: 8800, successRate: 81.8 },
        { month: "Mar", placements: 8100, applications: 9500, successRate: 85.3 },
        { month: "Apr", placements: 7800, applications: 9200, successRate: 84.8 },
        { month: "May", placements: 8500, applications: 10100, successRate: 84.2 },
        { month: "Jun", placements: 9200, applications: 10800, successRate: 85.2 },
      ],
      demographics: [
        { category: "First-Gen Learners", percentage: 45, growth: 8.2 },
        { category: "Rural Background", percentage: 38, growth: 12.1 },
        { category: "Female Students", percentage: 42, growth: 15.3 },
        { category: "SC/ST/OBC", percentage: 52, growth: 6.7 },
      ],
    },
    performance: {
      byCategory: {
        "first-generation": { successRate: 78.2, improvement: 12.5 },
        rural: { successRate: 74.1, improvement: 18.3 },
        female: { successRate: 82.4, improvement: 9.7 },
        "sc-st-obc": { successRate: 76.8, improvement: 11.2 },
        general: { successRate: 85.1, improvement: 5.8 },
      },
      aiImpact: {
        withAI: 89.3,
        withoutAI: 72.1,
        improvement: 17.2,
        fairnessBoostUsage: 89.2,
      },
    },
  }

  return NextResponse.json({
    success: true,
    data: analyticsData,
    period,
    state,
    lastUpdated: new Date().toISOString(),
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { reportType, filters } = body

    // Mock report generation
    const reportData = {
      reportId: `RPT-${Date.now()}`,
      type: reportType,
      filters,
      status: "generating",
      estimatedTime: "2-3 minutes",
      downloadUrl: null,
    }

    // Simulate report generation
    setTimeout(() => {
      reportData.status = "completed"
      reportData.downloadUrl = `/api/reports/download/${reportData.reportId}`
    }, 2000)

    return NextResponse.json({
      success: true,
      data: reportData,
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to generate report" }, { status: 500 })
  }
}
