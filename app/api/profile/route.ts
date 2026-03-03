import { NextResponse } from "next/server"

// Mock student profile management
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const studentId = searchParams.get("studentId")

  // Mock profile data
  const mockProfile = {
    id: studentId || "1",
    name: "Priya Sharma",
    email: "priya.sharma@email.com",
    phone: "+91-9876543210",
    education: {
      degree: "B.Tech Computer Science",
      college: "Government Engineering College",
      year: "3rd Year",
      cgpa: "8.2",
    },
    skills: ["JavaScript", "Python", "HTML/CSS", "Problem Solving"],
    interests: ["Web Development", "Data Analysis", "AI/ML"],
    location: "Jaipur, Rajasthan",
    preferredLocations: ["Jaipur", "Delhi", "Bangalore"],
    languages: ["Hindi", "English", "Rajasthani"],
    experience: [],
    projects: [
      {
        title: "E-commerce Website",
        description: "Built a responsive e-commerce site using React and Node.js",
        technologies: ["React", "Node.js", "MongoDB"],
      },
    ],
    achievements: ["Dean's List 2024", "Coding Competition Winner"],
    background: "first-generation-learner",
  }

  return NextResponse.json({
    success: true,
    data: mockProfile,
  })
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()

    // Mock profile update
    return NextResponse.json({
      success: true,
      message: "Profile updated successfully",
      data: body,
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to update profile" }, { status: 500 })
  }
}
