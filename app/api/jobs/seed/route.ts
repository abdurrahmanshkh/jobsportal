import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"
import { Job } from "@/models/Job"

export const dynamic = "force-dynamic"

const sampleJobs = [
  {
    title: "Senior Frontend Developer",
    company: "TechCorp Inc",
    location: "San Francisco, CA",
    remote: true,
    employmentType: "Full-time",
    minExperience: 5,
    maxExperience: 8,
    salary: { min: 150000, max: 200000, currency: "INR" },
    description:
      "We are looking for a Senior Frontend Developer to join our team. You will be responsible for building and maintaining our web applications using React and TypeScript.\n\n**Responsibilities:**\n- Build responsive web applications\n- Collaborate with design team\n- Write clean, maintainable code",
    requirements: [
      "5+ years of frontend experience",
      "Expert in React and TypeScript",
      "Experience with state management",
    ],
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "GraphQL"],
    applyUrl: "https://example.com/apply/senior-frontend",
    postedBy: { name: "John Recruiter", phone: "1234567890" },
    source: "LinkedIn",
  },
  {
    title: "Backend Engineer",
    company: "DataFlow Systems",
    location: "New York, NY",
    remote: false,
    employmentType: "Full-time",
    minExperience: 3,
    maxExperience: 6,
    salary: { min: 120000, max: 160000, currency: "INR" },
    description:
      "Join our backend team to build scalable APIs and services. We work with Node.js, PostgreSQL, and AWS.\n\nYou will design and implement APIs that power our products used by millions of users.",
    requirements: ["3+ years backend experience", "Proficient in Node.js", "Database design skills"],
    skills: ["Node.js", "PostgreSQL", "AWS", "Docker", "Redis"],
    applyUrl: "https://example.com/apply/backend",
    postedBy: { name: "Sarah HR", phone: "0987654321" },
    source: "Referral",
  },
  {
    title: "DevOps Engineer",
    company: "CloudScale",
    location: "Remote",
    remote: true,
    employmentType: "Full-time",
    minExperience: 4,
    maxExperience: 7,
    salary: { min: 140000, max: 180000, currency: "INR" },
    description:
      "We need a DevOps Engineer to manage our cloud infrastructure and CI/CD pipelines. Experience with Kubernetes and Terraform is required.",
    requirements: ["4+ years DevOps experience", "Kubernetes expertise", "CI/CD pipeline management"],
    skills: ["Kubernetes", "Terraform", "AWS", "GitHub Actions", "Linux"],
    applyUrl: "https://example.com/apply/devops",
    postedBy: { name: "Mike Tech Lead" },
    source: "WhatsApp Group",
  },
  {
    title: "Product Designer",
    company: "DesignHub",
    location: "Austin, TX",
    remote: true,
    employmentType: "Full-time",
    minExperience: 3,
    maxExperience: 5,
    salary: { min: 100000, max: 140000, currency: "INR" },
    description:
      "Looking for a creative Product Designer to shape user experiences for our SaaS platform. You will work closely with product and engineering teams.",
    requirements: ["3+ years product design experience", "Figma expert", "Strong portfolio"],
    skills: ["Figma", "UI/UX", "Prototyping", "User Research", "Design Systems"],
    applyUrl: "https://example.com/apply/designer",
    postedBy: { name: "Lisa Design Lead" },
  },
  {
    title: "Data Scientist",
    company: "AI Innovations",
    location: "Seattle, WA",
    remote: true,
    employmentType: "Full-time",
    minExperience: 2,
    maxExperience: 5,
    salary: { min: 130000, max: 170000, currency: "INR" },
    description:
      "Join our data science team to build ML models and analyze large datasets. We use Python, TensorFlow, and BigQuery.",
    requirements: ["MS/PhD in relevant field", "Python and ML expertise", "Experience with large datasets"],
    skills: ["Python", "TensorFlow", "SQL", "Machine Learning", "Statistics"],
    applyUrl: "https://example.com/apply/data-scientist",
    postedBy: { name: "Dr. Alex Research" },
    source: "University Referral",
  },
  {
    title: "Mobile Developer (React Native)",
    company: "AppWorks",
    location: "Chicago, IL",
    remote: false,
    employmentType: "Full-time",
    minExperience: 2,
    maxExperience: 4,
    salary: { min: 90000, max: 130000, currency: "INR" },
    description:
      "Build cross-platform mobile applications using React Native. You will work on both iOS and Android apps.",
    requirements: [
      "2+ years React Native experience",
      "Published apps on App Store/Play Store",
      "JavaScript/TypeScript proficiency",
    ],
    skills: ["React Native", "TypeScript", "iOS", "Android", "Redux"],
    applyUrl: "https://example.com/apply/mobile",
    postedBy: { name: "Chris Mobile Lead" },
  },
  {
    title: "Technical Writer",
    company: "DocuTech",
    location: "Remote",
    remote: true,
    employmentType: "Contract",
    minExperience: 2,
    maxExperience: 5,
    salary: { min: 70000, max: 100000, currency: "INR" },
    description:
      "Create technical documentation for our developer tools and APIs. Strong writing skills and technical background required.",
    requirements: ["2+ years technical writing", "API documentation experience", "Developer background preferred"],
    skills: ["Technical Writing", "API Documentation", "Markdown", "Git"],
    applyUrl: "https://example.com/apply/writer",
    postedBy: { name: "Emma Content" },
  },
  {
    title: "Full Stack Developer",
    company: "StartupXYZ",
    location: "Boston, MA",
    remote: true,
    employmentType: "Full-time",
    minExperience: 3,
    maxExperience: 6,
    salary: { min: 110000, max: 150000, currency: "INR" },
    description:
      "Join our early-stage startup as a Full Stack Developer. You will have significant impact on product direction and technical decisions.",
    requirements: ["3+ years full stack experience", "Startup experience preferred", "Self-motivated"],
    skills: ["React", "Node.js", "PostgreSQL", "AWS", "TypeScript"],
    applyUrl: "https://example.com/apply/fullstack",
    postedBy: { name: "Tom Founder" },
    source: "Angel List",
  },
  {
    title: "QA Engineer",
    company: "QualityFirst",
    location: "Denver, CO",
    remote: false,
    employmentType: "Full-time",
    minExperience: 2,
    maxExperience: 4,
    salary: { min: 80000, max: 110000, currency: "INR" },
    description:
      "Ensure quality of our software products through automated and manual testing. Experience with Selenium and Cypress preferred.",
    requirements: ["2+ years QA experience", "Test automation skills", "Attention to detail"],
    skills: ["Selenium", "Cypress", "Jest", "Manual Testing", "CI/CD"],
    applyUrl: "https://example.com/apply/qa",
    postedBy: { name: "Quality Team" },
  },
  {
    title: "Security Engineer",
    company: "SecureNet",
    location: "Washington, DC",
    remote: true,
    employmentType: "Full-time",
    minExperience: 5,
    maxExperience: 10,
    salary: { min: 160000, max: 220000, currency: "INR" },
    description:
      "Lead security initiatives and protect our infrastructure from threats. You will conduct security audits and implement best practices.",
    requirements: ["5+ years security experience", "CISSP or equivalent", "Penetration testing skills"],
    skills: ["Security", "Penetration Testing", "AWS Security", "SIEM", "Compliance"],
    applyUrl: "https://example.com/apply/security",
    postedBy: { name: "CISO Office" },
  },
  {
    title: "Engineering Manager",
    company: "GrowthTech",
    location: "Los Angeles, CA",
    remote: true,
    employmentType: "Full-time",
    minExperience: 8,
    maxExperience: 12,
    salary: { min: 200000, max: 280000, currency: "INR" },
    description:
      "Lead a team of 8-10 engineers building our core platform. You will mentor engineers, drive technical decisions, and deliver projects.",
    requirements: ["8+ years engineering experience", "3+ years management", "Track record of delivery"],
    skills: ["Leadership", "Agile", "System Design", "People Management", "Technical Strategy"],
    applyUrl: "https://example.com/apply/em",
    postedBy: { name: "VP Engineering" },
  },
  {
    title: "Machine Learning Engineer",
    company: "NeuralWorks",
    location: "San Jose, CA",
    remote: true,
    employmentType: "Full-time",
    minExperience: 3,
    maxExperience: 6,
    salary: { min: 150000, max: 200000, currency: "INR" },
    description: "Build and deploy ML models at scale. Work on NLP, computer vision, and recommendation systems.",
    requirements: ["MS in CS/ML", "Production ML experience", "Strong Python skills"],
    skills: ["PyTorch", "TensorFlow", "MLOps", "Python", "Kubernetes"],
    applyUrl: "https://example.com/apply/mle",
    postedBy: { name: "AI Team" },
  },
  {
    title: "Junior Developer",
    company: "TechStart",
    location: "Miami, FL",
    remote: false,
    employmentType: "Full-time",
    minExperience: 0,
    maxExperience: 2,
    salary: { min: 60000, max: 80000, currency: "INR" },
    description:
      "Great opportunity for recent graduates! Join our team to learn and grow as a software developer. Mentorship provided.",
    requirements: ["CS degree or bootcamp", "Basic programming knowledge", "Eagerness to learn"],
    skills: ["JavaScript", "HTML", "CSS", "Git", "Problem Solving"],
    applyUrl: "https://example.com/apply/junior",
    postedBy: { name: "HR Team" },
    source: "Campus Recruiting",
  },
  {
    title: "Site Reliability Engineer",
    company: "ScaleUp Systems",
    location: "Portland, OR",
    remote: true,
    employmentType: "Full-time",
    minExperience: 4,
    maxExperience: 8,
    salary: { min: 140000, max: 190000, currency: "INR" },
    description: "Ensure reliability and performance of our distributed systems. On-call rotation required.",
    requirements: ["4+ years SRE/DevOps experience", "Distributed systems knowledge", "Incident management"],
    skills: ["SRE", "Prometheus", "Grafana", "Go", "Kubernetes"],
    applyUrl: "https://example.com/apply/sre",
    postedBy: { name: "Platform Team" },
  },
  {
    title: "Frontend Developer Intern",
    company: "InternHub",
    location: "Remote",
    remote: true,
    employmentType: "Internship",
    salary: { min: 30, max: 40, currency: "INR" },
    description:
      "Summer internship opportunity for students. Work on real projects and learn from experienced developers.",
    requirements: ["Currently enrolled in CS program", "Basic React knowledge", "Available for 3 months"],
    skills: ["React", "JavaScript", "CSS", "Git"],
    applyUrl: "https://example.com/apply/intern",
    postedBy: { name: "Internship Coordinator" },
    source: "University Partnership",
  },
  {
    title: "Solutions Architect",
    company: "Enterprise Solutions",
    location: "Atlanta, GA",
    remote: true,
    employmentType: "Full-time",
    minExperience: 7,
    maxExperience: 12,
    salary: { min: 170000, max: 230000, currency: "INR" },
    description: "Design and implement enterprise solutions for our clients. Travel up to 25% required.",
    requirements: ["7+ years architecture experience", "Cloud certifications", "Client-facing skills"],
    skills: ["AWS", "Azure", "System Architecture", "Enterprise Solutions", "Communication"],
    applyUrl: "https://example.com/apply/architect",
    postedBy: { name: "Solutions Team" },
  },
  {
    title: "Platform Engineer",
    company: "PlatformCo",
    location: "Phoenix, AZ",
    remote: true,
    employmentType: "Full-time",
    minExperience: 4,
    maxExperience: 7,
    salary: { min: 130000, max: 170000, currency: "INR" },
    description: "Build and maintain our internal developer platform. Focus on improving developer productivity.",
    requirements: ["4+ years platform/DevOps experience", "IaC expertise", "API design skills"],
    skills: ["Terraform", "Kubernetes", "Go", "Platform Engineering", "CI/CD"],
    applyUrl: "https://example.com/apply/platform",
    postedBy: { name: "Platform Lead" },
  },
  {
    title: "Blockchain Developer",
    company: "CryptoTech",
    location: "Remote",
    remote: true,
    employmentType: "Contract",
    minExperience: 2,
    maxExperience: 5,
    salary: { min: 120000, max: 180000, currency: "INR" },
    description: "Develop smart contracts and DApps on Ethereum and other chains. Web3 experience required.",
    requirements: ["2+ years blockchain experience", "Solidity proficiency", "Web3 ecosystem knowledge"],
    skills: ["Solidity", "Ethereum", "Web3.js", "Smart Contracts", "DeFi"],
    applyUrl: "https://example.com/apply/blockchain",
    postedBy: { name: "Crypto Team" },
    source: "Discord",
  },
  {
    title: "Technical Support Engineer",
    company: "SupportNow",
    location: "Dallas, TX",
    remote: false,
    employmentType: "Full-time",
    minExperience: 1,
    maxExperience: 3,
    salary: { min: 60000, max: 85000, currency: "INR" },
    description:
      "Provide technical support to customers and help troubleshoot issues. Great communication skills required.",
    requirements: ["1+ years support experience", "Technical troubleshooting skills", "Customer-focused"],
    skills: ["Technical Support", "Communication", "Troubleshooting", "SQL", "Linux"],
    applyUrl: "https://example.com/apply/support",
    postedBy: { name: "Support Manager" },
  },
  {
    title: "AI Research Scientist",
    company: "AI Labs",
    location: "Palo Alto, CA",
    remote: false,
    employmentType: "Full-time",
    minExperience: 3,
    maxExperience: 8,
    salary: { min: 180000, max: 250000, currency: "INR" },
    description: "Conduct cutting-edge AI research and publish papers. PhD required.",
    requirements: ["PhD in ML/AI", "Published research papers", "Strong theoretical foundation"],
    skills: ["Deep Learning", "Research", "Python", "PyTorch", "Publications"],
    applyUrl: "https://example.com/apply/research",
    postedBy: { name: "Research Director" },
  },
]

export async function GET(request: NextRequest) {
  // Security check
  const seedSecret = request.nextUrl.searchParams.get("secret")
  const isDev = process.env.NODE_ENV === "development"
  const validSecret = seedSecret === process.env.SEED_SECRET

  if (!isDev && !validSecret) {
    return NextResponse.json(
      { error: "Seed endpoint is only available in development or with valid secret" },
      { status: 403 },
    )
  }

  try {
    await connectToDatabase()

    // Check if jobs already exist
    const existingCount = await Job.countDocuments()
    if (existingCount > 0) {
      return NextResponse.json({
        message: `Database already has ${existingCount} jobs. Skipping seed.`,
        seeded: false,
      })
    }

    // Create jobs with slugs
    const jobsToCreate = sampleJobs.map((job) => ({
      ...job,
      slug:
        `${job.company}-${job.title}`
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") + `-${Date.now().toString(36).slice(-4)}${Math.random().toString(36).slice(-2)}`,
    }))

    await Job.insertMany(jobsToCreate)

    return NextResponse.json({
      message: `Successfully seeded ${jobsToCreate.length} jobs`,
      seeded: true,
      count: jobsToCreate.length,
    })
  } catch (error) {
    console.error("Error seeding jobs:", error)
    return NextResponse.json({ error: "Failed to seed jobs" }, { status: 500 })
  }
}
