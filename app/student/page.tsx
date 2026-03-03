import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Clock, IndianRupee, Star, Filter } from "lucide-react"
import Link from "next/link"

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold">AI</span>
              </div>
              <span className="text-xl font-bold">AINav</span>
            </Link>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/student/profile">Profile</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/student/applications">Applications</Link>
              </Button>
              <Button variant="outline" size="sm">
                हिंदी
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, Priya!</h1>
          <p className="text-muted-foreground">Find your perfect internship with AI-powered recommendations</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold">92%</div>
                  <div className="text-sm text-muted-foreground">Match Score</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Search className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold">15</div>
                  <div className="text-sm text-muted-foreground">Recommendations</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold">3</div>
                  <div className="text-sm text-muted-foreground">Applications</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold">Jaipur</div>
                  <div className="text-sm text-muted-foreground">Preferred City</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Find Internships</CardTitle>
            <CardDescription>Search and filter internships based on your preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input placeholder="Search by role, company, or skills..." className="w-full" />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
                <Button>Search</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* AI Recommendations */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">AI Recommendations</h2>
              <Badge variant="secondary">Powered by AI</Badge>
            </div>

            <div className="space-y-4">
              {/* Recommendation Card 1 */}
              <Card className="border-primary/20">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">Software Development Intern</CardTitle>
                      <CardDescription>Tech Solutions Pvt Ltd • Bangalore, Karnataka</CardDescription>
                    </div>
                    <Badge className="bg-primary/10 text-primary border-primary/20">92% Match</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />6 months
                      </div>
                      <div className="flex items-center gap-1">
                        <IndianRupee className="h-4 w-4" />
                        15,000/month
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["JavaScript", "React", "Node.js"].map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Work on real-world web applications and gain hands-on experience in full-stack development.
                    </p>
                    <div className="bg-muted/50 p-3 rounded-lg">
                      <div className="text-sm font-medium text-primary mb-1">Why this matches you:</div>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Strong JavaScript skills match</li>
                        <li>• Location preference aligned</li>
                        <li>• Education background suitable</li>
                      </ul>
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1">Apply Now</Button>
                      <Button variant="outline">View Details</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendation Card 2 */}
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">Data Analysis Intern</CardTitle>
                      <CardDescription>Analytics Corp • Hyderabad, Telangana</CardDescription>
                    </div>
                    <Badge variant="secondary">85% Match</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />5 months
                      </div>
                      <div className="flex items-center gap-1">
                        <IndianRupee className="h-4 w-4" />
                        18,000/month
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["Python", "SQL", "Excel", "Tableau"].map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Analyze large datasets and create insights for business decision making.
                    </p>
                    <div className="bg-muted/50 p-3 rounded-lg">
                      <div className="text-sm font-medium text-primary mb-1">Skill gaps to bridge:</div>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Advanced SQL techniques</li>
                        <li>• Machine Learning basics</li>
                      </ul>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1 bg-transparent">
                        Apply Now
                      </Button>
                      <Button variant="outline">View Details</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Completion */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Profile Completion</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-medium">75%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "75%" }}></div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                    <Link href="/student/profile">Complete Profile</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Skill Development */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recommended Courses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg">
                    <div className="font-medium text-sm">Advanced React Development</div>
                    <div className="text-xs text-muted-foreground">SWAYAM Platform</div>
                    <Button size="sm" variant="outline" className="w-full mt-2 bg-transparent">
                      Enroll Now
                    </Button>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="font-medium text-sm">SQL for Data Analysis</div>
                    <div className="text-xs text-muted-foreground">Skill India</div>
                    <Button size="sm" variant="outline" className="w-full mt-2 bg-transparent">
                      Enroll Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent" asChild>
                    <Link href="/student/mentor">Find a Mentor</Link>
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent" asChild>
                    <Link href="/student/applications">Track Applications</Link>
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent" asChild>
                    <Link href="/student/resources">Learning Resources</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
