import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const sector = searchParams.get("sector") || "all"

  const skillsGapData = {
    overview: {
      totalSkillsAnalyzed: 156,
      criticalGaps: 23,
      emergingSkills: 18,
      averageGapPercentage: 15.7,
    },
    skillDemand: [
      { skill: "JavaScript", demand: 85, supply: 65, gap: 20, trend: "increasing", priority: "high" },
      { skill: "Python", demand: 78, supply: 58, gap: 20, trend: "stable", priority: "high" },
      { skill: "Data Analysis", demand: 72, supply: 45, gap: 27, trend: "increasing", priority: "critical" },
      { skill: "React", demand: 68, supply: 52, gap: 16, trend: "increasing", priority: "medium" },
      { skill: "SQL", demand: 65, supply: 48, gap: 17, trend: "stable", priority: "medium" },
      { skill: "Digital Marketing", demand: 55, supply: 72, gap: -17, trend: "decreasing", priority: "low" },
      { skill: "Content Writing", demand: 48, supply: 68, gap: -20, trend: "stable", priority: "low" },
      { skill: "Machine Learning", demand: 62, supply: 28, gap: 34, trend: "increasing", priority: "critical" },
      { skill: "Cloud Computing", demand: 58, supply: 32, gap: 26, trend: "increasing", priority: "high" },
      { skill: "Cybersecurity", demand: 54, supply: 25, gap: 29, trend: "increasing", priority: "critical" },
    ],
    sectorAnalysis: {
      technology: {
        criticalGaps: ["Machine Learning", "Cloud Computing", "Cybersecurity"],
        emergingSkills: ["AI/ML", "DevOps", "Blockchain"],
        averageGap: 22.3,
      },
      marketing: {
        criticalGaps: ["Data Analytics", "Marketing Automation"],
        emergingSkills: ["Growth Hacking", "Influencer Marketing"],
        averageGap: 8.7,
      },
      finance: {
        criticalGaps: ["Financial Modeling", "Risk Analysis"],
        emergingSkills: ["Fintech", "Cryptocurrency"],
        averageGap: 18.9,
      },
    },
    recommendations: [
      {
        skill: "Machine Learning",
        action: "Launch intensive ML bootcamp program",
        timeline: "3-6 months",
        expectedImpact: "Reduce gap by 15%",
        priority: "critical",
        resources: ["SWAYAM courses", "Industry partnerships", "Hands-on projects"],
      },
      {
        skill: "Data Analysis",
        action: "Expand data science curriculum in colleges",
        timeline: "6-12 months",
        expectedImpact: "Reduce gap by 12%",
        priority: "high",
        resources: ["Faculty training", "Industry datasets", "Analytics tools"],
      },
      {
        skill: "Cloud Computing",
        action: "Partner with cloud providers for certification programs",
        timeline: "2-4 months",
        expectedImpact: "Reduce gap by 10%",
        priority: "high",
        resources: ["AWS/Azure partnerships", "Free tier access", "Certification vouchers"],
      },
    ],
    courseMapping: {
      "Machine Learning": [
        { title: "Introduction to Machine Learning", provider: "SWAYAM", duration: "12 weeks", enrollment: 15420 },
        { title: "AI Fundamentals", provider: "Skill India", duration: "8 weeks", enrollment: 8930 },
      ],
      "Data Analysis": [
        { title: "Data Science with Python", provider: "SWAYAM", duration: "16 weeks", enrollment: 22150 },
        { title: "Business Analytics", provider: "Skill India", duration: "10 weeks", enrollment: 12680 },
      ],
      JavaScript: [
        { title: "Modern JavaScript Development", provider: "SWAYAM", duration: "14 weeks", enrollment: 28940 },
        { title: "Web Development Bootcamp", provider: "Skill India", duration: "12 weeks", enrollment: 18750 },
      ],
    },
  }

  return NextResponse.json({
    success: true,
    data: skillsGapData,
    sector,
    lastUpdated: new Date().toISOString(),
  })
}
