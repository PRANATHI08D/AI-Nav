"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Users, Award, BookOpen, Target, Download, Building2, IndianRupee } from "lucide-react"
import Link from "next/link"

// Mock data for government dashboard
const overviewStats = {
  totalStudents: 125420,
  activeInternships: 8945,
  successfulPlacements: 94230,
  partnerCompanies: 2340,
  averageStipend: 14500,
  completionRate: 87.3,
}

const placementTrends = [
  { month: "Jan", placements: 6800, applications: 8200 },
  { month: "Feb", placements: 7200, applications: 8800 },
  { month: "Mar", placements: 8100, applications: 9500 },
  { month: "Apr", placements: 7800, applications: 9200 },
  { month: "May", placements: 8500, applications: 10100 },
  { month: "Jun", placements: 9200, applications: 10800 },
]

const demographicData = [
  { category: "First-Gen Learners", value: 45, color: "#0891b2" },
  { category: "Rural Background", value: 38, color: "#d97706" },
  { category: "Female Students", value: 42, color: "#dc2626" },
  { category: "SC/ST/OBC", value: 52, color: "#7c3aed" },
]

const stateWiseData = [
  { state: "Uttar Pradesh", students: 18500, placements: 14200, rate: 76.8 },
  { state: "Maharashtra", students: 15200, placements: 13100, rate: 86.2 },
  { state: "Bihar", students: 12800, placements: 9800, rate: 76.6 },
  { state: "West Bengal", students: 11200, placements: 9500, rate: 84.8 },
  { state: "Rajasthan", students: 9800, placements: 8200, rate: 83.7 },
  { state: "Karnataka", students: 8900, placements: 8100, rate: 91.0 },
]

const skillDemandData = [
  { skill: "JavaScript", demand: 85, supply: 65, gap: 20 },
  { skill: "Python", demand: 78, supply: 58, gap: 20 },
  { skill: "Data Analysis", demand: 72, supply: 45, gap: 27 },
  { skill: "Digital Marketing", demand: 68, supply: 72, gap: -4 },
  { skill: "Content Writing", demand: 55, supply: 68, gap: -13 },
]

export default function GovernmentDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("6months")
  const [selectedState, setSelectedState] = useState("all")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">AI</span>
                </div>
                <span className="text-xl font-bold">AINav</span>
              </Link>
              <Badge variant="secondary">Government Dashboard</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1month">1 Month</SelectItem>
                  <SelectItem value="3months">3 Months</SelectItem>
                  <SelectItem value="6months">6 Months</SelectItem>
                  <SelectItem value="1year">1 Year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold">{overviewStats.totalStudents.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Total Students</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold">{overviewStats.activeInternships.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Active Internships</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold">{overviewStats.successfulPlacements.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Successful Placements</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold">{overviewStats.partnerCompanies.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Partner Companies</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <IndianRupee className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold">₹{overviewStats.averageStipend.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Avg. Stipend</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold">{overviewStats.completionRate}%</div>
                  <div className="text-sm text-muted-foreground">Completion Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="demographics">Demographics</TabsTrigger>
            <TabsTrigger value="geography">Geography</TabsTrigger>
            <TabsTrigger value="skills">Skills Gap</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Placement Trends</CardTitle>
                  <CardDescription>Monthly placement vs application trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={placementTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="placements" stroke="#0891b2" name="Placements" strokeWidth={2} />
                      <Line
                        type="monotone"
                        dataKey="applications"
                        stroke="#d97706"
                        name="Applications"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Success Rate by Category</CardTitle>
                  <CardDescription>Placement success across different student categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">First-Generation Learners</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: "78%" }}></div>
                        </div>
                        <span className="text-sm font-medium">78%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Rural Background</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: "74%" }}></div>
                        </div>
                        <span className="text-sm font-medium">74%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Female Students</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: "82%" }}></div>
                        </div>
                        <span className="text-sm font-medium">82%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">SC/ST/OBC</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: "76%" }}></div>
                        </div>
                        <span className="text-sm font-medium">76%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">General Category</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                        </div>
                        <span className="text-sm font-medium">85%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Program Impact Metrics</CardTitle>
                <CardDescription>Key performance indicators for the PM Internship Scheme</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">94.2%</div>
                    <div className="text-sm text-muted-foreground">Student Satisfaction</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">89.5%</div>
                    <div className="text-sm text-muted-foreground">Employer Satisfaction</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">67.8%</div>
                    <div className="text-sm text-muted-foreground">Full-time Conversion</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">₹18.2K</div>
                    <div className="text-sm text-muted-foreground">Avg. Post-Internship Salary</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Demographics Tab */}
          <TabsContent value="demographics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Student Demographics</CardTitle>
                  <CardDescription>Distribution of students by background</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={demographicData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ category, value }) => `${category}: ${value}%`}
                      >
                        {demographicData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Diversity Impact</CardTitle>
                  <CardDescription>How AI recommendations promote inclusivity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Fairness Boost Applied</span>
                        <Badge variant="secondary">89.2% of recommendations</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        AI system actively promotes equal opportunities for disadvantaged students
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Rural Student Success</span>
                        <Badge variant="secondary">+12% improvement</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Significant improvement in rural student placement rates with AI assistance
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Gender Parity Progress</span>
                        <Badge variant="secondary">42% female participation</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Steady progress towards gender balance in tech internships
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Geography Tab */}
          <TabsContent value="geography" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>State-wise Performance</CardTitle>
                    <CardDescription>Student enrollment and placement rates by state</CardDescription>
                  </div>
                  <Select value={selectedState} onValueChange={setSelectedState}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All States</SelectItem>
                      <SelectItem value="north">North India</SelectItem>
                      <SelectItem value="south">South India</SelectItem>
                      <SelectItem value="east">East India</SelectItem>
                      <SelectItem value="west">West India</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stateWiseData.map((state) => (
                    <div key={state.state} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{state.state}</div>
                        <div className="text-sm text-muted-foreground">
                          {state.students.toLocaleString()} students • {state.placements.toLocaleString()} placements
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-32 bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: `${state.rate}%` }}></div>
                        </div>
                        <span className="text-sm font-medium w-12">{state.rate}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills Gap Tab */}
          <TabsContent value="skills" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Skills Gap Analysis</CardTitle>
                <CardDescription>Market demand vs student skill supply analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={skillDemandData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="skill" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="demand" fill="#0891b2" name="Market Demand" />
                    <Bar dataKey="supply" fill="#d97706" name="Student Supply" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>High Demand Skills</CardTitle>
                  <CardDescription>Skills with highest market demand</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {skillDemandData
                      .filter((skill) => skill.gap > 15)
                      .map((skill) => (
                        <div key={skill.skill} className="flex items-center justify-between">
                          <span className="text-sm">{skill.skill}</span>
                          <Badge variant="destructive">Gap: {skill.gap}%</Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recommended Actions</CardTitle>
                  <CardDescription>Policy recommendations based on data</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="font-medium text-sm">Expand JavaScript Training</div>
                      <div className="text-xs text-muted-foreground">20% skill gap identified</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="font-medium text-sm">Promote Data Science Courses</div>
                      <div className="text-xs text-muted-foreground">27% skill gap in data analysis</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="font-medium text-sm">Partner with Tech Companies</div>
                      <div className="text-xs text-muted-foreground">Increase internship opportunities</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Generate Reports</CardTitle>
                  <CardDescription>Create detailed reports for stakeholders</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Monthly Performance Report
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Diversity & Inclusion Report
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Skills Gap Analysis Report
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    State-wise Performance Report
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Data Insights</CardTitle>
                  <CardDescription>Key insights from AI analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                      <div className="font-medium text-sm mb-1">AI Recommendation Impact</div>
                      <div className="text-xs text-muted-foreground">
                        Students using AI recommendations show 23% higher placement success rate
                      </div>
                    </div>
                    <div className="p-4 bg-secondary/5 border border-secondary/20 rounded-lg">
                      <div className="font-medium text-sm mb-1">Rural Student Progress</div>
                      <div className="text-xs text-muted-foreground">
                        Rural students benefit most from fairness-aware AI matching algorithms
                      </div>
                    </div>
                    <div className="p-4 bg-muted border rounded-lg">
                      <div className="font-medium text-sm mb-1">Skill Development Success</div>
                      <div className="text-xs text-muted-foreground">
                        78% of students complete recommended SWAYAM courses within 3 months
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
