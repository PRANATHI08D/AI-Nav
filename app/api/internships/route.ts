import { NextResponse } from "next/server"

// Mock internship data for demonstration
const mockInternships = [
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
  },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")
  const location = searchParams.get("location")
  const skills = searchParams.get("skills")

  let filteredInternships = mockInternships

  // Apply filters
  if (category) {
    filteredInternships = filteredInternships.filter((internship) =>
      internship.category.toLowerCase().includes(category.toLowerCase()),
    )
  }

  if (location) {
    filteredInternships = filteredInternships.filter((internship) =>
      internship.location.toLowerCase().includes(location.toLowerCase()),
    )
  }

  if (skills) {
    const skillArray = skills.split(",").map((s) => s.trim().toLowerCase())
    filteredInternships = filteredInternships.filter((internship) =>
      internship.skills.some((skill) => skillArray.some((searchSkill) => skill.toLowerCase().includes(searchSkill))),
    )
  }

  return NextResponse.json({
    success: true,
    data: filteredInternships,
    total: filteredInternships.length,
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { studentId, internshipId } = body

    // Mock application submission
    const application = {
      id: Date.now(),
      studentId,
      internshipId,
      status: "submitted",
      appliedAt: new Date().toISOString(),
    }

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully",
      data: application,
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to submit application" }, { status: 500 })
  }
}
