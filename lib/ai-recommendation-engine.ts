// AI Recommendation Engine for AINav
// Implements hybrid recommendation system with fairness-aware scoring

export interface StudentProfile {
  id: string
  name: string
  skills: string[]
  interests: string[]
  education: {
    degree: string
    college: string
    year: string
    cgpa: string
  }
  location: string
  preferredLocations: string[]
  languages: string[]
  experience: any[]
  projects: any[]
  background: "first-generation-learner" | "regular" | "disadvantaged"
  demographics: {
    gender?: string
    category?: string
    ruralUrban?: "rural" | "urban"
  }
}

export interface Internship {
  id: number
  title: string
  company: string
  location: string
  duration: string
  stipend: string
  skills: string[]
  description: string
  category: string
  eligibility: string
  applicationDeadline: string
  requirements?: {
    minCGPA?: number
    preferredYear?: string[]
    mandatorySkills?: string[]
  }
}

export interface RecommendationResult {
  internshipId: number
  matchScore: number
  baseScore: number
  fairnessBoost: number
  reasons: string[]
  skillGaps: string[]
  suggestedCourses: Array<{
    title: string
    provider: string
    url: string
    priority: "high" | "medium" | "low"
  }>
  confidenceLevel: "high" | "medium" | "low"
}

export class AIRecommendationEngine {
  private skillSynonyms: Record<string, string[]> = {
    javascript: ["js", "node.js", "nodejs", "react", "vue", "angular"],
    python: ["django", "flask", "pandas", "numpy", "scikit-learn"],
    "data analysis": ["analytics", "data science", "statistics", "tableau", "power bi"],
    "web development": ["frontend", "backend", "full stack", "html", "css"],
    "machine learning": ["ml", "ai", "artificial intelligence", "deep learning"],
  }

  private locationSimilarity: Record<string, string[]> = {
    delhi: ["new delhi", "ncr", "gurgaon", "noida"],
    mumbai: ["pune", "nashik", "thane"],
    bangalore: ["bengaluru", "mysore", "mangalore"],
    hyderabad: ["secunderabad", "warangal"],
    chennai: ["coimbatore", "madurai"],
  }

  // Content-based similarity calculation
  private calculateContentSimilarity(student: StudentProfile, internship: Internship): number {
    let score = 0
    let maxScore = 0

    // Skill matching (40% weight)
    const skillWeight = 0.4
    const studentSkills = this.normalizeSkills(student.skills)
    const internshipSkills = this.normalizeSkills(internship.skills)

    const skillMatch = this.calculateSkillSimilarity(studentSkills, internshipSkills)
    score += skillMatch * skillWeight
    maxScore += skillWeight

    // Interest matching (25% weight)
    const interestWeight = 0.25
    const interestMatch = this.calculateInterestSimilarity(
      student.interests,
      internship.category,
      internship.description,
    )
    score += interestMatch * interestWeight
    maxScore += interestWeight

    // Location preference (20% weight)
    const locationWeight = 0.2
    const locationMatch = this.calculateLocationSimilarity(student.preferredLocations, internship.location)
    score += locationMatch * locationWeight
    maxScore += locationWeight

    // Education relevance (15% weight)
    const educationWeight = 0.15
    const educationMatch = this.calculateEducationRelevance(student.education, internship.eligibility)
    score += educationMatch * educationWeight
    maxScore += educationWeight

    return maxScore > 0 ? score / maxScore : 0
  }

  // Fairness-aware scoring adjustment
  private calculateFairnessBoost(student: StudentProfile, baseScore: number): number {
    let boost = 0

    // First-generation learner boost
    if (student.background === "first-generation-learner") {
      boost += 0.1
    }

    // Rural background boost
    if (student.demographics.ruralUrban === "rural") {
      boost += 0.08
    }

    // Gender diversity boost (for underrepresented fields)
    if (student.demographics.gender === "female") {
      boost += 0.05
    }

    // Disadvantaged background boost
    if (student.background === "disadvantaged") {
      boost += 0.12
    }

    // Apply diminishing returns to prevent over-boosting
    const maxBoost = 0.25
    boost = Math.min(boost, maxBoost)

    // Only apply boost if base score is reasonable (above 0.3)
    return baseScore >= 0.3 ? boost : boost * 0.5
  }

  private normalizeSkills(skills: string[]): string[] {
    return skills.map((skill) => {
      const normalized = skill.toLowerCase().trim()
      // Check for synonyms
      for (const [key, synonyms] of Object.entries(this.skillSynonyms)) {
        if (synonyms.includes(normalized) || normalized.includes(key)) {
          return key
        }
      }
      return normalized
    })
  }

  private calculateSkillSimilarity(studentSkills: string[], internshipSkills: string[]): number {
    if (internshipSkills.length === 0) return 0.5 // Neutral if no specific skills required

    let matches = 0
    const totalRequired = internshipSkills.length

    for (const requiredSkill of internshipSkills) {
      const hasSkill = studentSkills.some(
        (studentSkill) =>
          studentSkill === requiredSkill ||
          studentSkill.includes(requiredSkill) ||
          requiredSkill.includes(studentSkill),
      )
      if (hasSkill) matches++
    }

    // Bonus for having additional relevant skills
    const extraSkills = studentSkills.filter(
      (skill) => !internshipSkills.some((req) => skill === req || skill.includes(req)),
    ).length

    const baseScore = matches / totalRequired
    const bonusScore = Math.min(extraSkills * 0.1, 0.2) // Max 20% bonus

    return Math.min(baseScore + bonusScore, 1.0)
  }

  private calculateInterestSimilarity(interests: string[], category: string, description: string): number {
    if (interests.length === 0) return 0.5

    const normalizedInterests = interests.map((i) => i.toLowerCase())
    const normalizedCategory = category.toLowerCase()
    const normalizedDescription = description.toLowerCase()

    let score = 0
    for (const interest of normalizedInterests) {
      if (normalizedCategory.includes(interest) || interest.includes(normalizedCategory)) {
        score += 0.8
      } else if (normalizedDescription.includes(interest)) {
        score += 0.4
      }
    }

    return Math.min(score / interests.length, 1.0)
  }

  private calculateLocationSimilarity(preferredLocations: string[], internshipLocation: string): number {
    if (preferredLocations.length === 0) return 0.7 // Neutral if no preference

    const normalizedInternshipLocation = internshipLocation.toLowerCase()

    for (const preferred of preferredLocations) {
      const normalizedPreferred = preferred.toLowerCase()

      // Exact match
      if (normalizedInternshipLocation.includes(normalizedPreferred)) {
        return 1.0
      }

      // Similar locations
      for (const [key, similar] of Object.entries(this.locationSimilarity)) {
        if (normalizedPreferred.includes(key) && similar.some((loc) => normalizedInternshipLocation.includes(loc))) {
          return 0.8
        }
      }
    }

    return 0.2 // Low score for non-preferred locations
  }

  private calculateEducationRelevance(education: StudentProfile["education"], eligibility: string): number {
    const normalizedEligibility = eligibility.toLowerCase()
    const normalizedDegree = education.degree.toLowerCase()

    // Check if degree matches eligibility
    if (normalizedEligibility.includes("any") || normalizedEligibility.includes("graduate")) {
      return 0.8
    }

    if (normalizedDegree.includes("computer") && normalizedEligibility.includes("computer")) {
      return 1.0
    }

    if (normalizedDegree.includes("engineering") && normalizedEligibility.includes("engineering")) {
      return 0.9
    }

    // Year relevance
    const yearScore = this.calculateYearRelevance(education.year)

    return Math.max(0.5, yearScore) // Minimum 50% relevance
  }

  private calculateYearRelevance(year: string): number {
    const yearNum = Number.parseInt(year)
    if (yearNum >= 3) return 1.0 // Final years preferred
    if (yearNum === 2) return 0.8
    return 0.6 // First year students
  }

  // Skill gap analysis
  private analyzeSkillGaps(studentSkills: string[], requiredSkills: string[]): string[] {
    const normalizedStudentSkills = this.normalizeSkills(studentSkills)
    const gaps: string[] = []

    for (const required of requiredSkills) {
      const hasSkill = normalizedStudentSkills.some(
        (skill) => skill === required.toLowerCase() || skill.includes(required.toLowerCase()),
      )

      if (!hasSkill) {
        gaps.push(required)
      }
    }

    return gaps
  }

  // Course recommendation based on skill gaps
  private recommendCourses(skillGaps: string[]): Array<{
    title: string
    provider: string
    url: string
    priority: "high" | "medium" | "low"
  }> {
    const courseDatabase: Record<
      string,
      Array<{
        title: string
        provider: string
        url: string
        priority: "high" | "medium" | "low"
      }>
    > = {
      react: [
        { title: "Advanced React Development", provider: "SWAYAM", url: "#", priority: "high" },
        { title: "React Fundamentals", provider: "Skill India", url: "#", priority: "medium" },
      ],
      python: [
        { title: "Python for Data Science", provider: "SWAYAM", url: "#", priority: "high" },
        { title: "Python Programming Basics", provider: "Skill India", url: "#", priority: "medium" },
      ],
      sql: [
        { title: "SQL for Data Analysis", provider: "SWAYAM", url: "#", priority: "high" },
        { title: "Database Management", provider: "Skill India", url: "#", priority: "medium" },
      ],
      "machine learning": [
        { title: "Introduction to Machine Learning", provider: "SWAYAM", url: "#", priority: "high" },
        { title: "AI Fundamentals", provider: "Skill India", url: "#", priority: "medium" },
      ],
    }

    const recommendations: Array<{
      title: string
      provider: string
      url: string
      priority: "high" | "medium" | "low"
    }> = []

    for (const gap of skillGaps) {
      const normalizedGap = gap.toLowerCase()
      for (const [skill, courses] of Object.entries(courseDatabase)) {
        if (normalizedGap.includes(skill) || skill.includes(normalizedGap)) {
          recommendations.push(...courses)
        }
      }
    }

    // Remove duplicates and sort by priority
    const uniqueRecommendations = recommendations.filter(
      (course, index, self) => index === self.findIndex((c) => c.title === course.title),
    )

    return uniqueRecommendations.sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 }
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    })
  }

  // Generate explanation for recommendation
  private generateReasons(
    student: StudentProfile,
    internship: Internship,
    skillMatch: number,
    locationMatch: number,
    interestMatch: number,
  ): string[] {
    const reasons: string[] = []

    if (skillMatch > 0.7) {
      reasons.push("Strong skill alignment with requirements")
    } else if (skillMatch > 0.4) {
      reasons.push("Good foundational skills match")
    }

    if (locationMatch > 0.8) {
      reasons.push("Perfect location match with preferences")
    } else if (locationMatch > 0.6) {
      reasons.push("Location aligns with preferences")
    }

    if (interestMatch > 0.6) {
      reasons.push("Career interests strongly align")
    }

    if (student.background === "first-generation-learner") {
      reasons.push("Excellent opportunity for first-generation learners")
    }

    if (
      student.education.degree.toLowerCase().includes("computer") &&
      internship.category.toLowerCase().includes("technology")
    ) {
      reasons.push("Perfect match for your technical background")
    }

    return reasons.length > 0 ? reasons : ["Good overall fit based on profile analysis"]
  }

  // Main recommendation function
  public generateRecommendations(
    student: StudentProfile,
    internships: Internship[],
    maxRecommendations = 10,
  ): RecommendationResult[] {
    const recommendations: RecommendationResult[] = []

    for (const internship of internships) {
      // Calculate base content similarity
      const baseScore = this.calculateContentSimilarity(student, internship)

      // Apply fairness-aware boost
      const fairnessBoost = this.calculateFairnessBoost(student, baseScore)

      // Final score
      const finalScore = Math.min(baseScore + fairnessBoost, 1.0)

      // Skip very low matches
      if (finalScore < 0.2) continue

      // Analyze skill gaps
      const skillGaps = this.analyzeSkillGaps(student.skills, internship.skills)

      // Recommend courses
      const suggestedCourses = this.recommendCourses(skillGaps)

      // Generate reasons
      const skillMatch = this.calculateSkillSimilarity(
        this.normalizeSkills(student.skills),
        this.normalizeSkills(internship.skills),
      )
      const locationMatch = this.calculateLocationSimilarity(student.preferredLocations, internship.location)
      const interestMatch = this.calculateInterestSimilarity(
        student.interests,
        internship.category,
        internship.description,
      )

      const reasons = this.generateReasons(student, internship, skillMatch, locationMatch, interestMatch)

      // Determine confidence level
      let confidenceLevel: "high" | "medium" | "low" = "low"
      if (finalScore > 0.8) confidenceLevel = "high"
      else if (finalScore > 0.6) confidenceLevel = "medium"

      recommendations.push({
        internshipId: internship.id,
        matchScore: Math.round(finalScore * 100) / 100,
        baseScore: Math.round(baseScore * 100) / 100,
        fairnessBoost: Math.round(fairnessBoost * 100) / 100,
        reasons,
        skillGaps,
        suggestedCourses: suggestedCourses.slice(0, 3), // Top 3 courses
        confidenceLevel,
      })
    }

    // Sort by final score and return top recommendations
    return recommendations.sort((a, b) => b.matchScore - a.matchScore).slice(0, maxRecommendations)
  }

  // Analyze student profile for insights
  public analyzeProfile(student: StudentProfile): {
    strengths: string[]
    improvementAreas: string[]
    careerPath: string
    confidenceScore: number
    diversityAdvantages: string[]
  } {
    const strengths: string[] = []
    const improvementAreas: string[] = []
    let careerPath = "General"
    const diversityAdvantages: string[] = []

    // Analyze skills
    const techSkills = student.skills.filter((skill) =>
      ["javascript", "python", "java", "react", "node.js"].some((tech) => skill.toLowerCase().includes(tech)),
    )

    if (techSkills.length >= 3) {
      strengths.push("Strong technical skill foundation")
      careerPath = "Technology"
    } else if (techSkills.length >= 1) {
      strengths.push("Good technical aptitude")
      improvementAreas.push("Expand technical skill set")
    }

    // Analyze education
    const cgpa = Number.parseFloat(student.education.cgpa)
    if (cgpa >= 8.0) {
      strengths.push("Excellent academic performance")
    } else if (cgpa >= 7.0) {
      strengths.push("Good academic standing")
    } else {
      improvementAreas.push("Focus on improving academic performance")
    }

    // Analyze diversity advantages
    if (student.background === "first-generation-learner") {
      diversityAdvantages.push("First-generation learner - eligible for special programs")
    }

    if (student.demographics.ruralUrban === "rural") {
      diversityAdvantages.push("Rural background - priority in government schemes")
    }

    if (student.demographics.gender === "female" && careerPath === "Technology") {
      diversityAdvantages.push("Women in tech - access to diversity programs")
    }

    // Calculate confidence score
    let confidenceScore = 0.5
    if (strengths.length > improvementAreas.length) confidenceScore += 0.2
    if (student.projects && student.projects.length > 0) confidenceScore += 0.1
    if (cgpa >= 7.5) confidenceScore += 0.1
    if (diversityAdvantages.length > 0) confidenceScore += 0.1

    return {
      strengths,
      improvementAreas,
      careerPath,
      confidenceScore: Math.min(confidenceScore, 1.0),
      diversityAdvantages,
    }
  }
}

// Export singleton instance
export const aiRecommendationEngine = new AIRecommendationEngine()
