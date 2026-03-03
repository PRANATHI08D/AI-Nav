import { NextResponse } from "next/server"
import { aiRecommendationEngine, type StudentProfile, type Internship } from "@/lib/ai-recommendation-engine"

// Mock internship database (in real implementation, this would come from database)
const mockInternships: Internship[] = [
  {
    id: 1,
    title: "Software Development Intern",
    company: "Tech Solutions Pvt Ltd",
    location: "Bangalore, Karnataka",
    duration: "6 months",
    stipend: "₹15,000/month",
    skills: ["JavaScript", "React", "Node.js"],
    description: "Work on real-world web applications and gain hands-on experience in full-stack development.",
    category: "Technology",
    eligibility: "Computer Science, IT students",
    applicationDeadline: "2025-02-15",
    requirements: {
      minCGPA: 7.0,
      preferredYear: ["3", "4"],
      mandatorySkills: ["JavaScript"],
    },
  },
  {
    id: 2,
    title: "Digital Marketing Intern",
    company: "Creative Agency",
    location: "Mumbai, Maharashtra",
    duration: "4 months",
    stipend: "₹12,000/month",
    skills: ["Social Media", "Content Writing", "Analytics"],
    description: "Learn digital marketing strategies and execute campaigns for various clients.",
    category: "Marketing",
    eligibility: "Any graduate",
    applicationDeadline: "2025-02-20",
  },
  {
    id: 3,
    title: "Data Analysis Intern",
    company: "Analytics Corp",
    location: "Hyderabad, Telangana",
    duration: "5 months",
    stipend: "₹18,000/month",
    skills: ["Python", "SQL", "Excel", "Tableau"],
    description: "Analyze large datasets and create insights for business decision making.",
    category: "Data Science",
    eligibility: "Statistics, Mathematics, Computer Science students",
    applicationDeadline: "2025-02-10",
    requirements: {
      minCGPA: 7.5,
      preferredYear: ["3", "4"],
      mandatorySkills: ["Python", "SQL"],
    },
  },
  {
    id: 4,
    title: "UI/UX Design Intern",
    company: "Design Studio",
    location: "Delhi, NCR",
    duration: "4 months",
    stipend: "₹14,000/month",
    skills: ["Figma", "Adobe XD", "User Research", "Prototyping"],
    description: "Create user-centered designs for mobile and web applications.",
    category: "Design",
    eligibility: "Design, Computer Science students",
    applicationDeadline: "2025-02-25",
  },
  {
    id: 5,
    title: "Content Writing Intern",
    company: "Media House",
    location: "Jaipur, Rajasthan",
    duration: "3 months",
    stipend: "₹10,000/month",
    skills: ["Writing", "Research", "SEO", "Social Media"],
    description: "Create engaging content for various digital platforms and publications.",
    category: "Content",
    eligibility: "Any graduate with good writing skills",
    applicationDeadline: "2025-03-01",
  },
]

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { studentProfile, maxRecommendations = 10 } = body

    if (!studentProfile) {
      return NextResponse.json({ success: false, message: "Student profile is required" }, { status: 400 })
    }

    // Generate AI recommendations
    const recommendations = aiRecommendationEngine.generateRecommendations(
      studentProfile as StudentProfile,
      mockInternships,
      maxRecommendations,
    )

    // Analyze student profile
    const profileAnalysis = aiRecommendationEngine.analyzeProfile(studentProfile as StudentProfile)

    // Get detailed internship information for recommendations
    const detailedRecommendations = recommendations.map((rec) => {
      const internship = mockInternships.find((i) => i.id === rec.internshipId)
      return {
        ...rec,
        internship,
      }
    })

    return NextResponse.json({
      success: true,
      data: {
        recommendations: detailedRecommendations,
        profileAnalysis,
        totalRecommendations: recommendations.length,
        aiInsights: {
          topMatchScore: recommendations[0]?.matchScore || 0,
          averageMatchScore:
            recommendations.length > 0
              ? recommendations.reduce((sum, rec) => sum + rec.matchScore, 0) / recommendations.length
              : 0,
          fairnessBoostApplied: recommendations.some((rec) => rec.fairnessBoost > 0),
          skillGapAnalysisAvailable: recommendations.some((rec) => rec.skillGaps.length > 0),
        },
      },
    })
  } catch (error) {
    console.error("AI Recommendation Error:", error)
    return NextResponse.json({ success: false, message: "Failed to generate recommendations" }, { status: 500 })
  }
}

// Get recommendation explanation
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const studentId = searchParams.get("studentId")
  const internshipId = searchParams.get("internshipId")

  if (!studentId || !internshipId) {
    return NextResponse.json({ success: false, message: "Student ID and Internship ID are required" }, { status: 400 })
  }

  // Mock detailed explanation (in real implementation, fetch from database)
  const explanation = {
    matchScore: 0.92,
    breakdown: {
      skillMatch: 0.85,
      locationMatch: 1.0,
      interestMatch: 0.8,
      educationMatch: 0.9,
      fairnessBoost: 0.1,
    },
    reasons: [
      "Strong JavaScript and React skills align perfectly with requirements",
      "Preferred location matches exactly",
      "Web development interests strongly align with role",
      "Computer Science background is ideal for this position",
      "First-generation learner boost applied for equal opportunity",
    ],
    skillGaps: ["Advanced React patterns", "Backend API development"],
    improvementSuggestions: [
      "Complete 'Advanced React Development' course on SWAYAM",
      "Build a full-stack project to demonstrate end-to-end skills",
      "Practice with REST API development using Node.js",
    ],
    successProbability: "High",
    timeToImprove: "2-3 weeks with focused learning",
  }

  return NextResponse.json({
    success: true,
    data: explanation,
  })
}
