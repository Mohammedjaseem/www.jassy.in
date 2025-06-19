"use client"

import { useState, useEffect } from "react"
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink,
  Building,
  Code,
  Zap,
  Globe,
  ArrowRight,
  Star,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export default function FuturisticPortfolio() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-teal-900/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]" />

        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        {/* Mouse Follower Gradient */}
        <div
          className="absolute w-96 h-96 bg-gradient-radial from-cyan-500/10 to-transparent rounded-full blur-3xl transition-all duration-300 ease-out pointer-events-none"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/20 border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Mohammed Jaseem
            </div>
            <div className="hidden md:flex space-x-8">
              {["About", "Experience", "Skills", "Projects", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="relative text-gray-300 hover:text-cyan-400 transition-all duration-300 group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className={`space-y-8 transition-all duration-1000 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-20 opacity-0"}`}
            >
              <div className="space-y-6">
                <div className="flex items-center space-x-2 text-cyan-400">
                  <Sparkles className="w-5 h-5" />
                  <span className="text-sm font-medium tracking-wider uppercase">Software Engineer</span>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
                  <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent">
                    Mohammed
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Jaseem
                  </span>
                </h1>

                <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
                  Crafting the future through code. Passionate about building innovative solutions that bridge
                  technology and human experience. Currently leading digital transformation as IT Manager at Edentu.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white border-0 px-8 py-6 text-lg font-medium rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300"
                >
                  <a href="https://www.jassy.in/Mohammed%20Jaseem.pdf" target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-5 w-5" />
                    Download Resume
                  </a>
                </Button>

                <Button
                  variant="outline"
                  asChild
                  className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 px-8 py-6 text-lg rounded-xl backdrop-blur-sm"
                >
                  <a href="#contact">
                    <Mail className="mr-2 h-5 w-5" />
                    Get In Touch
                  </a>
                </Button>
              </div>

              <div className="flex space-x-4 pt-4">
                {[
                  { icon: Github, href: "https://github.com/mohammedjaseem" },
                  { icon: Linkedin, href: "https://linkedin.com/in/mohammedjaseem" },
                ].map(({ icon: Icon, href }, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    size="icon"
                    asChild
                    className="w-12 h-12 rounded-xl bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 transition-all duration-300"
                  >
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      <Icon className="h-5 w-5 text-gray-300 hover:text-cyan-400" />
                    </a>
                  </Button>
                ))}
              </div>
            </div>

            <div
              className={`flex justify-center lg:justify-end transition-all duration-1000 delay-300 ${isVisible ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0"}`}
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                <div className="relative w-80 h-80 rounded-full bg-gradient-to-br from-cyan-400/20 to-purple-600/20 p-2 backdrop-blur-sm">
                  <Image
                    src="/profile-photo.jpg"
                    alt="Mohammed Jaseem - Software Engineer at his workspace"
                    width={300}
                    height={300}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>

                {/* Floating Status Indicator */}
                <div className="absolute -bottom-4 -right-4 bg-black/80 backdrop-blur-sm rounded-2xl p-4 border border-cyan-500/30">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-300">Available for work</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "5+", label: "Years Experience" },
              { number: "50+", label: "Projects Completed" },
              { number: "2", label: "Companies Founded" },
              { number: "100%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:bg-white/10">
                  <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 mt-2">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Transforming ideas into digital reality through innovative technology solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-cyan-500/50 transition-all duration-300 group">
              <CardHeader>
                <CardTitle className="flex items-center text-white group-hover:text-cyan-400 transition-colors">
                  <Building className="mr-3 h-6 w-6" />
                  Current Role
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="font-semibold text-lg text-cyan-400">IT Manager at Edentu Pvt Ltd</p>
                  <p className="text-gray-300 leading-relaxed">
                    Spearheading digital transformation initiatives, managing cutting-edge IT infrastructure, and
                    leading cross-functional teams to deliver innovative technology solutions.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-purple-500/50 transition-all duration-300 group">
              <CardHeader>
                <CardTitle className="flex items-center text-white group-hover:text-purple-400 transition-colors">
                  <Zap className="mr-3 h-6 w-6" />
                  Entrepreneurship
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="font-semibold text-lg text-purple-400">Founder of Connect!</p>
                  <p className="text-gray-300 leading-relaxed">
                    Building the next generation of connectivity solutions, creating platforms that bring people and
                    businesses together through innovative technology.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Tech Arsenal
              </span>
            </h2>
            <p className="text-xl text-gray-300">Cutting-edge technologies I work with</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Frontend Mastery",
                icon: Code,
                skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js", "Framer Motion"],
                gradient: "from-cyan-500 to-blue-500",
              },
              {
                title: "Backend Excellence",
                icon: Globe,
                skills: ["Node.js", "Python", "Express.js", "MongoDB", "PostgreSQL", "GraphQL"],
                gradient: "from-purple-500 to-pink-500",
              },
              {
                title: "DevOps & Cloud",
                icon: Zap,
                skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform", "Monitoring"],
                gradient: "from-green-500 to-teal-500",
              },
            ].map((category, index) => (
              <Card
                key={index}
                className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-cyan-500/50 transition-all duration-500 group hover:scale-105"
              >
                <CardHeader>
                  <CardTitle className="flex items-center text-white group-hover:text-cyan-400 transition-colors">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${category.gradient} mr-4`}>
                      <category.icon className="h-6 w-6 text-white" />
                    </div>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="bg-white/10 text-gray-300 hover:bg-cyan-500/20 hover:text-cyan-400 transition-all duration-300 justify-center py-2"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h2>
            <p className="text-xl text-gray-300">Innovative solutions that make a difference</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Connect! Platform",
                description:
                  "Next-generation networking platform with AI-powered matching and real-time collaboration tools",
                tech: ["React", "Node.js", "AI/ML", "WebRTC"],
                gradient: "from-cyan-500 to-blue-500",
              },
              {
                title: "Smart IT Dashboard",
                description:
                  "Enterprise-level IT infrastructure monitoring with predictive analytics and automated responses",
                tech: ["Python", "Django", "TensorFlow", "Docker"],
                gradient: "from-purple-500 to-pink-500",
              },
              {
                title: "Quantum Portfolio",
                description: "This futuristic portfolio showcasing modern web technologies and interactive experiences",
                tech: ["Next.js", "TypeScript", "Framer Motion", "Three.js"],
                gradient: "from-green-500 to-teal-500",
              },
            ].map((project, index) => (
              <Card
                key={index}
                className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-cyan-500/50 transition-all duration-500 group hover:scale-105 overflow-hidden"
              >
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />
                <CardHeader>
                  <CardTitle className="text-white group-hover:text-cyan-400 transition-colors flex items-center justify-between">
                    {project.title}
                    <Star className="h-5 w-5 text-yellow-400" />
                  </CardTitle>
                  <CardDescription className="text-gray-300 leading-relaxed">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <Badge key={techIndex} className="bg-white/10 text-cyan-400 border-cyan-500/30">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 group/btn"
                    >
                      <ExternalLink className="mr-2 h-4 w-4 group-hover/btn:rotate-45 transition-transform" />
                      Explore Project
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {"Let's Connect"}
              </span>
            </h2>
            <p className="text-xl text-gray-300">Ready to build the future together?</p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-cyan-500/50 transition-all duration-500">
              <CardContent className="p-8">
                <div className="space-y-8">
                  <div className="text-center">
                    <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                      {
                        "I'm always excited to discuss innovative projects, cutting-edge technologies, and opportunities to create something extraordinary together."
                      }
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      asChild
                      className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white border-0 px-8 py-6 text-lg rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300"
                    >
                      <a href="mailto:contact@jassy.in">
                        <Mail className="mr-2 h-5 w-5" />
                        Send Message
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      asChild
                      className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 px-8 py-6 text-lg rounded-xl backdrop-blur-sm"
                    >
                      <a href="https://linkedin.com/in/mohammedjaseem" target="_blank" rel="noopener noreferrer">
                        <Linkedin className="mr-2 h-5 w-5" />
                        Connect on LinkedIn
                      </a>
                    </Button>
                  </div>

                  <div className="flex justify-center space-x-6 pt-6">
                    {[
                      { icon: Github, href: "https://github.com/mohammedjaseem", color: "hover:text-purple-400" },
                      { icon: Linkedin, href: "https://linkedin.com/in/mohammedjaseem", color: "hover:text-cyan-400" },
                    ].map(({ icon: Icon, href, color }, index) => (
                      <a
                        key={index}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`text-gray-400 ${color} transition-all duration-300 hover:scale-110`}
                      >
                        <Icon className="h-8 w-8" />
                      </a>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 px-4 sm:px-6 lg:px-8 mt-20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2024 Mohammed Jaseem. Crafted with passion and cutting-edge technology.</p>
        </div>
      </footer>
    </div>
  )
}
