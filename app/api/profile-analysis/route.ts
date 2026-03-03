import { NextResponse } from "next/server"
import { aiRecommendationEngine, type StudentProfile } from "@/lib/ai-recommendation-engine"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { studentProfile } = body

    if (!studentProfile) {
      return NextResponse.json({ success: false, message: "Student profile is required" }, { status: 400 })
    }

    // Analyze the student profile using AI
    const analysis = aiRecommendationEngine.analyzeProfile(studentProfile as StudentProfile)

    // Generate additional insights
    const additionalInsights = {
      profileCompleteness: calculateProfileCompleteness(studentProfile),
      marketDemand: analyzeMarketDemand(studentProfile.skills, studentProfile.interests),
      competitiveAdvantage: analyzeCompetitiveAdvantage(studentProfile),
      recommendedActions: generateRecommendedActions(studentProfile, analysis),
    }

    return NextResponse.json({
      success: true,
      data: {
        ...analysis,
        ...additionalInsights,
        lastAnalyzed: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error("Profile Analysis Error:", error)
    return NextResponse.json({ success: false, message: "Failed to analyze profile" }, { status: 500 })
  }
}

function calculateProfileCompleteness(profile: StudentProfile): {
  percentage: number
  missingFields: string[]
  suggestions: string[]
} {
  const requiredFields = [
    { field: "skills", weight: 25, present: profile.skills && profile.skills.length > 0 },
    { field: "interests", weight: 20, present: profile.interests && profile.interests.length > 0 },
    { field: "education", weight: 20, present: profile.education && profile.education.degree },
    { field: "projects", weight: 15, present: profile.projects && profile.projects.length > 0 },
    { field: "experience", weight: 10, present: profile.experience && profile.experience.length > 0 },
    {
      field: "preferredLocations",
      weight: 10,
      present: profile.preferredLocations && profile.preferredLocations.length > 0,
    },
  ]

  let totalScore = 0
  const missingFields: string[] = []
  const suggestions: string[] = []

  for (const field of requiredFields) {
    if (field.present) {
      totalScore += field.weight
    } else {
      missingFields.push(field.field)

      switch (field.field) {
        case "skills":
          suggestions.push("Add your technical and soft skills to improve match accuracy")
          break
        case "interests":
          suggestions.push("Specify your career interests to get better recommendations")
          break
        case "projects":
          suggestions.push("Add your projects to showcase practical experience")
          break
        case "experience":
          suggestions.push("Include any work experience or internships")
          break
        case "preferredLocations":
          suggestions.push("Set location preferences for targeted opportunities")
          break
      }
    }
  }

  return {
    percentage: totalScore,
    missingFields,
    suggestions,
  }
}

function analyzeMarketDemand(
  skills: string[],
  interests: string[],
): {
  demandLevel: "high" | "medium" | "low"
  trendingSkills: string[]
  marketInsights: string[]
} {
  const highDemandSkills = ["javascript", "python", "react", "node.js", "sql", "machine learning", "data analysis"]
  const trendingSkills = ["ai/ml", "cloud computing", "cybersecurity", "blockchain", "devops"]

  const userHighDemandSkills = skills.filter((skill) =>
    highDemandSkills.some((demand) => skill.toLowerCase().includes(demand)),
  )

  let demandLevel: "high" | "medium" | "low" = "low"
  if (userHighDemandSkills.length >= 3) demandLevel = "high"
  else if (userHighDemandSkills.length >= 1) demandLevel = "medium"

  const marketInsights: string[] = []

  if (demandLevel === "high") {
    marketInsights.push("Your skills are in high demand in the current job market")
  }

  if (skills.some((skill) => skill.toLowerCase().includes("python"))) {
    marketInsights.push("Python skills open doors to data science and AI opportunities")
  }

  if (skills.some((skill) => skill.toLowerCase().includes("javascript"))) {
    marketInsights.push("JavaScript expertise is valuable for web development roles")
  }

  return {
    demandLevel,
    trendingSkills: trendingSkills.filter(
      (trend) => !skills.some((skill) => skill.toLowerCase().includes(trend.toLowerCase())),
    ),
    marketInsights,
  }
}

function analyzeCompetitiveAdvantage(profile: StudentProfile): {
  uniqueStrengths: string[]
  differentiators: string[]
  positioningAdvice: string[]
} {
  const uniqueStrengths: string[] = []
  const differentiators: string[] = []
  const positioningAdvice: string[] = []

  // Analyze unique combinations
  const hasWebSkills = profile.skills.some((skill) =>
    ["javascript", "react", "html", "css"].some((web) => skill.toLowerCase().includes(web)),
  )
  const hasDataSkills = profile.skills.some((skill) =>
    ["python", "sql", "data", "analytics"].some((data) => skill.toLowerCase().includes(data)),
  )

  if (hasWebSkills && hasDataSkills) {
    uniqueStrengths.push("Full-stack + Data Science combination")
    differentiators.push("Rare combination of web development and data analysis skills")
    positioningAdvice.push("Position yourself for data-driven web applications and analytics dashboards")
  }

  // Background advantages
  if (profile.background === "first-generation-learner") {
    differentiators.push("First-generation learner with strong determination")
    positioningAdvice.push("Highlight your unique perspective and resilience in applications")
  }

  if (profile.demographics.ruralUrban === "rural") {
    differentiators.push("Rural background with tech skills")
    positioningAdvice.push("Emphasize your ability to bridge technology gaps in underserved areas")
  }

  // Academic performance
  const cgpa = Number.parseFloat(profile.education.cgpa)
  if (cgpa >= 8.5) {
    uniqueStrengths.push("Exceptional academic performance")
  }

  return {
    uniqueStrengths,
    differentiators,
    positioningAdvice,
  }
}

function generateRecommendedActions(
  profile: StudentProfile,
  analysis: any,
): Array<{
  action: string
  priority: "high" | "medium" | "low"
  timeframe: string
  impact: string
}> {
  const actions: Array<{
    action: string
    priority: "high" | "medium" | "low"
    timeframe: string
    impact: string
  }> = []

  // Based on improvement areas
  if (analysis.improvementAreas.includes("Expand technical skill set")) {
    actions.push({
      action: "Learn a new programming language or framework",
      priority: "high",
      timeframe: "2-3 months",
      impact: "Significantly improve job market competitiveness",
    })
  }

  // Based on profile completeness
  if (!profile.projects || profile.projects.length === 0) {
    actions.push({
      action: "Build and showcase 2-3 personal projects",
      priority: "high",
      timeframe: "1-2 months",
      impact: "Demonstrate practical skills to employers",
    })
  }

  // Based on career path
  if (analysis.careerPath === "Technology") {
    actions.push({
      action: "Contribute to open-source projects on GitHub",
      priority: "medium",
      timeframe: "Ongoing",
      impact: "Build professional network and demonstrate collaboration skills",
    })
  }

  // General recommendations
  actions.push({
    action: "Complete relevant courses on SWAYAM or Skill India platforms",
    priority: "medium",
    timeframe: "1-3 months",
    impact: "Fill skill gaps and earn recognized certifications",
  })

  return actions
}
