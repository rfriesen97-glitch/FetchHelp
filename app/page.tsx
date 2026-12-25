import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  Users, 
  Shield, 
  Star, 
  ArrowRight, 
  CheckCircle,
  Briefcase,
  MapPin,
  Clock,
  DollarSign
} from "lucide-react"

export default function HomePage() {
  const features = [
    {
      icon: Search,
      title: "Find the Right Help",
      description: "Browse thousands of skilled workers across all categories, from tech support to home repairs."
    },
    {
      icon: Shield,
      title: "Secure & Trusted",
      description: "All workers are verified with background checks and insurance. Your payments are protected."
    },
    {
      icon: Star,
      title: "Quality Guaranteed",
      description: "Read reviews, check ratings, and choose workers with proven track records."
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Join a community of helpful neighbors and skilled professionals in your area."
    }
  ]

  const categories = [
    { name: "Tech Support", count: "1,234 workers", icon: "💻" },
    { name: "Home Repairs", count: "2,156 workers", icon: "🔧" },
    { name: "Cleaning", count: "987 workers", icon: "🧹" },
    { name: "Moving & Delivery", count: "1,543 workers", icon: "📦" },
    { name: "Yard Work", count: "876 workers", icon: "🌱" },
    { name: "Pet Care", count: "654 workers", icon: "🐕" }
  ]

  const recentJobs = [
    {
      title: "Fix leaky kitchen faucet",
      location: "San Francisco, CA",
      budget: "$75-150",
      timeAgo: "2 hours ago",
      bids: 8
    },
    {
      title: "Help move furniture to new apartment",
      location: "Austin, TX",
      budget: "$200-300",
      timeAgo: "4 hours ago",
      bids: 12
    },
    {
      title: "Set up home WiFi network",
      location: "Seattle, WA",
      budget: "$100-200",
      timeAgo: "6 hours ago",
      bids: 5
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-emerald-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Get Help with
              <span className="text-blue-600"> Anything</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Connect with skilled workers in your area for home repairs, tech support, 
              moving help, and more. Post a job and get bids from verified professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup?role=customer">
                <Button size="lg" className="text-lg px-8 py-3">
                  Post a Job
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/auth/signup?role=worker">
                <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                  Find Work
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose FetchHelp?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We make it easy to find reliable help for any task, big or small.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-0 shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Popular Categories
            </h2>
            <p className="text-lg text-gray-600">
              Find help in these popular service categories
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{category.icon}</div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900">
                        {category.name}
                      </h3>
                      <p className="text-gray-600">{category.count}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/jobs">
              <Button variant="outline" size="lg">
                View All Categories
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Jobs Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Recent Jobs Posted
            </h2>
            <p className="text-lg text-gray-600">
              See what people in your area need help with
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentJobs.map((job, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{job.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      <span>{job.budget}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{job.timeAgo}</span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Badge variant="secondary">
                      {job.bids} bid{job.bids !== 1 ? 's' : ''}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/jobs">
              <Button size="lg">
                Browse All Jobs
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of customers and workers who trust FetchHelp
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup?role=customer">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                I Need Help
              </Button>
            </Link>
            <Link href="/auth/signup?role=worker">
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 text-white border-white hover:bg-white hover:text-blue-600">
                I Want to Help
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}