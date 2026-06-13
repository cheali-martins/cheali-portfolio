"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  Palette,
  GitBranch,
  FileSpreadsheet,
  Calendar,
  Send,
  ChevronDown,
  Sun,
  Moon,
} from "lucide-react"
import { useActionState } from "react"
import { submitContactForm, type ContactFormState } from "./actions"

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isVisible, setIsVisible] = useState({})
  const { theme, setTheme } = useTheme()
  const [contactFormState, contactFormAction, isContactPending] = useActionState(submitContactForm, {
    success: undefined,
    message: "",
    errors: {},
  } as ContactFormState)

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  // Intersection Observer for animations and active nav
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 },
    )

    const sections = document.querySelectorAll("section[id]")
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const skills = [
    { name: "HTML", icon: Code, category: "Frontend" },
    { name: "CSS", icon: Palette, category: "Frontend" },
    { name: "JavaScript", icon: Code, category: "Frontend" },
    { name: "React", icon: Code, category: "Frontend" },
    { name: "Next.js", icon: Code, category: "Frontend" },
    { name: "Tailwind CSS", icon: Palette, category: "Frontend" },
    { name: "Git", icon: GitBranch, category: "Tools" },
    { name: "Excel", icon: FileSpreadsheet, category: "Tools" },
  ]

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A modern e-commerce platform built with Next.js and Stripe integration.",
      image: "/images/ecommerce-project.png",
      link: "#",
    },
    {
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates.",
      image: "/images/task-management-project.png",
      link: "#",
    },
    {
      title: "Portfolio Website",
      description: "A responsive portfolio website showcasing modern web development.",
      image: "/images/portfolio-project.png",
      link: "#",
    },
  ]

  const timeline = [
    { year: "2024", title: "Senior Frontend Developer", company: "Tech Innovations Inc." },
    { year: "2023", title: "Frontend Developer", company: "Digital Solutions Ltd." },
    { year: "2022", title: "Junior Developer", company: "StartUp Hub" },
    { year: "2021", title: "Web Development Bootcamp", company: "Code Academy" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-x-hidden">
      {/* Floating Navigation */}
      <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-black/20 backdrop-blur-md border border-white/10 rounded-full px-6 py-3">
        <div className="hidden md:flex items-center space-x-8">
          {["home", "about", "skills", "projects", "contact"].map((section) => (
            <button
              key={section}
              onClick={() => scrollToSection(section)}
              className={`capitalize transition-all duration-300 hover:text-blue-400 ${
                activeSection === section ? "text-blue-400" : "text-white/70"
              }`}
            >
              {section}
            </button>
          ))}
          {/* Dark mode toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="hidden md:flex text-white/70 hover:text-white hover:bg-white/10"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center justify-between w-full">
          <span className="text-sm font-medium">Menu</span>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white/70 hover:text-white transition-colors"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-4 md:hidden">
            {["home", "about", "skills", "projects", "contact"].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="block w-full text-left py-2 capitalize text-white/70 hover:text-blue-400 transition-colors"
              >
                {section}
              </button>
            ))}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="flex items-center w-full text-left py-2 text-white/70 hover:text-blue-400 transition-colors"
            >
              <Sun className="h-4 w-4 mr-2 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 ml-0 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="ml-6">Toggle theme</span>
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-3xl"></div>
        <div
          className={`text-center z-10 transition-all duration-1000 ${isVisible.home ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 p-1">
            <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
              <img
                src="/placeholder.svg?height=120&width=120"
                alt="Ohaeri Ekene Janua-Ceali"
                className="w-28 h-28 rounded-full object-cover"
              />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Ohaeri Ekene Janua-Ceali
          </h1>
          <h2 className="text-2xl md:text-3xl text-white/80 mb-6">Front-End Developer</h2>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-8">
            Crafting beautiful, responsive, and user-friendly web experiences with modern technologies
          </p>
          <div className="flex justify-center space-x-4 mb-12">
            <Button variant="outline" size="icon" className="bg-white/10 border-white/20 hover:bg-white/20">
              <Github className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="bg-white/10 border-white/20 hover:bg-white/20">
              <Linkedin className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="bg-white/10 border-white/20 hover:bg-white/20">
              <Mail className="h-5 w-5" />
            </Button>
          </div>
          <button
            onClick={() => scrollToSection("about")}
            className="animate-bounce text-white/60 hover:text-white transition-colors"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div
            className={`transition-all duration-1000 ${isVisible.about ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-lg text-white/80 leading-relaxed">
                  I'm a passionate front-end developer with over 3 years of experience creating stunning, user-centric
                  web applications. I specialize in React, Next.js, and modern CSS frameworks, always staying up-to-date
                  with the latest web technologies and best practices.
                </p>
                <p className="text-lg text-white/80 leading-relaxed">
                  My journey in web development started with a curiosity about how websites work, and it has evolved
                  into a career focused on creating seamless digital experiences that users love. I believe in writing
                  clean, maintainable code and collaborating effectively with teams.
                </p>
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-blue-400 mb-6">Experience Timeline</h3>
                {timeline.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-blue-400 font-medium">{item.year}</div>
                      <div className="text-white font-semibold">{item.title}</div>
                      <div className="text-white/60">{item.company}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div
            className={`transition-all duration-1000 ${isVisible.skills ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Skills & Technologies
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {skills.map((skill, index) => {
                const Icon = skill.icon
                return (
                  <Card
                    key={index}
                    className="bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                  >
                    <CardContent className="p-6 text-center">
                      <Icon className="h-12 w-12 mx-auto mb-4 text-blue-400" />
                      <h3 className="text-white font-semibold mb-2">{skill.name}</h3>
                      <p className="text-white/60 text-sm">{skill.category}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div
            className={`transition-all duration-1000 ${isVisible.projects ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <Card
                  key={index}
                  className="bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105 group"
                >
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
                      <p className="text-white/70 mb-4">{project.description}</p>
                      <Button
                        variant="outline"
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-500 border-0 hover:from-blue-600 hover:to-purple-600"
                      >
                        View Project <ExternalLink className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div
            className={`transition-all duration-1000 ${isVisible.contact ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <Card className="bg-white/5 backdrop-blur-md border-white/10">
              <CardContent className="p-8">
                <form action={contactFormAction} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-white/80 mb-2">
                        Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        required
                        disabled={isContactPending}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-400 focus:ring-blue-400/20 disabled:opacity-50"
                        placeholder="Your name"
                      />
                      {contactFormState?.errors?.name && (
                        <p className="text-red-400 text-sm mt-1">{contactFormState.errors.name[0]}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-white/80 mb-2">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        disabled={isContactPending}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-400 focus:ring-blue-400/20 disabled:opacity-50"
                        placeholder="your.email@example.com"
                      />
                      {contactFormState?.errors?.email && (
                        <p className="text-red-400 text-sm mt-1">{contactFormState.errors.email[0]}</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-white/80 mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      disabled={isContactPending}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-400 focus:ring-blue-400/20 min-h-[120px] disabled:opacity-50"
                      placeholder="Tell me about your project..."
                    />
                    {contactFormState?.errors?.message && (
                      <p className="text-red-400 text-sm mt-1">{contactFormState.errors.message[0]}</p>
                    )}
                  </div>

                  {/* Success/Error Message */}
                  {contactFormState?.message && (
                    <div
                      className={`p-4 rounded-lg border ${
                        contactFormState.success
                          ? "bg-green-500/10 border-green-500/20 text-green-400"
                          : "bg-red-500/10 border-red-500/20 text-red-400"
                      }`}
                      role="alert"
                      aria-live="polite"
                    >
                      {contactFormState.message}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isContactPending}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isContactPending ? (
                      <>
                        <span className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-white/60">© 2024 Ohaeri Ekene Janua-Ceali. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
