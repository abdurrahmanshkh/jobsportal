import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, Linkedin, Github, Briefcase, MessageSquare, Globe } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us - hireAIble",
  description: "Get in touch with us for support, feedback, or to post job opportunities on hireAIble.",
}

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-16 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">Get in Touch</h1>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
              Have questions, feedback, or want to post a job? I'd love to hear from you!
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16">
          <div className="container mx-auto max-w-4xl px-4">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Contact Info Card */}
              <Card className="border-2 bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-950/20 dark:to-purple-950/20">
                <CardContent className="p-6">
                  <h2 className="mb-6 text-2xl font-bold text-foreground">Contact Information</h2>
                  <div className="space-y-4">
                    <a
                      href="mailto:as31@somaiya.edu"
                      className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-background/60 hover:scale-[1.02] transition-transform"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500">
                        <Mail className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-muted-foreground">Email</p>
                        <p className="text-sm font-semibold text-foreground">as31@somaiya.edu</p>
                      </div>
                    </a>

                    <a
                      href="tel:+919653332540"
                      className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-background/60 hover:scale-[1.02] transition-transform"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-teal-500">
                        <Phone className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-muted-foreground">Phone</p>
                        <p className="text-sm font-semibold text-foreground">+91 96533 32540</p>
                      </div>
                    </a>

                    <a
                      href="https://wa.me/919653332540"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-background/60 hover:scale-[1.02] transition-transform"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600">
                        <MessageSquare className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-muted-foreground">WhatsApp</p>
                        <p className="text-sm font-semibold text-foreground">Chat on WhatsApp</p>
                      </div>
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Social Links Card */}
              <Card className="border-2 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20">
                <CardContent className="p-6">
                  <h2 className="mb-6 text-2xl font-bold text-foreground">Connect With Me</h2>
                  <div className="space-y-4">
                    <a
                      href="https://abdurrahmanshkh.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-background/60 hover:scale-[1.02] transition-transform"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500">
                        <Globe className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-muted-foreground">Portfolio</p>
                        <p className="text-sm font-semibold text-foreground">abdurrahmanshkh.vercel.app</p>
                      </div>
                    </a>

                    <a
                      href="https://www.linkedin.com/in/abdurrahmanshkh/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-background/60 hover:scale-[1.02] transition-transform"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-blue-700">
                        <Linkedin className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-muted-foreground">LinkedIn</p>
                        <p className="text-sm font-semibold text-foreground">@abdurrahmanshkh</p>
                      </div>
                    </a>

                    <a
                      href="https://github.com/abdurrahmanshkh"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-background/60 hover:scale-[1.02] transition-transform"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gray-700 to-gray-900 dark:from-gray-600 dark:to-gray-800">
                        <Github className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-muted-foreground">GitHub</p>
                        <p className="text-sm font-semibold text-foreground">@abdurrahmanshkh</p>
                      </div>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Post a Job Section */}
            <Card className="mt-8 border-2 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
              <CardContent className="p-8 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500">
                    <Briefcase className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h2 className="mb-2 text-2xl font-bold text-foreground">Want to Post a Job?</h2>
                <p className="mb-6 text-muted-foreground">
                  Reach out to me via email or WhatsApp with your job details, and I'll help you post it on hireAIble.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:scale-[1.02] transition-transform"
                  >
                    <a href="mailto:as31@somaiya.edu?subject=Post a Job on hireAIble">
                      <Mail className="mr-2 h-4 w-4" />
                      Email Me
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="hover:scale-[1.02] transition-transform">
                    <a
                      href="https://wa.me/919653332540?text=Hi! I'd like to post a job on hireAIble"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageSquare className="mr-2 h-4 w-4" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Help Section */}
            <div className="mt-12 text-center">
              <h3 className="mb-4 text-xl font-semibold text-foreground">How Can I Help?</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="border bg-gradient-to-br from-blue-50/50 to-blue-100/50 dark:from-blue-950/10 dark:to-blue-900/20 hover:scale-[1.02] transition-transform">
                  <CardContent className="p-6">
                    <h4 className="mb-2 font-semibold text-foreground">Technical Issues</h4>
                    <p className="text-sm text-muted-foreground">
                      Facing bugs or technical problems? Let me know and I'll fix them ASAP.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border bg-gradient-to-br from-purple-50/50 to-purple-100/50 dark:from-purple-950/10 dark:to-purple-900/20 hover:scale-[1.02] transition-transform">
                  <CardContent className="p-6">
                    <h4 className="mb-2 font-semibold text-foreground">Feedback & Suggestions</h4>
                    <p className="text-sm text-muted-foreground">
                      Have ideas to improve hireAIble? Your feedback is valuable!
                    </p>
                  </CardContent>
                </Card>
                <Card className="border bg-gradient-to-br from-pink-50/50 to-pink-100/50 dark:from-pink-950/10 dark:to-pink-900/20 hover:scale-[1.02] transition-transform">
                  <CardContent className="p-6">
                    <h4 className="mb-2 font-semibold text-foreground">Job Posting</h4>
                    <p className="text-sm text-muted-foreground">
                      Want to post a job opportunity? Contact me with the details.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
