import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory analytics store
const analyticsData = {
  totalViews: 142,
  uniqueVisitors: 89,
  contactRequests: 12,
  uptime: "99.98%",
  avgResponseMs: 42,
  visitorsByRegion: [
    { country: "Kenya 🇰🇪", count: 68 },
    { country: "United States 🇺🇸", count: 32 },
    { country: "United Kingdom 🇬🇧", count: 24 },
    { country: "Germany 🇩🇪", count: 18 },
  ],
  recentEvents: [
    { type: "Page View", timestamp: new Date().toISOString(), path: "/" },
    { type: "Resume Downloaded", timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), path: "/api/resume/download" },
    { type: "Architecture Visualized", timestamp: new Date(Date.now() - 1000 * 60 * 40).toISOString(), path: "/#architecture" }
  ]
};

// In-memory messages store
interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
  status: "unread" | "read";
}

const contactMessages: ContactMessage[] = [
  {
    id: "msg-1",
    name: "Tech Talent Recruiter",
    email: "recruiter@cloudtech.com",
    subject: "Backend Developer Role - AWS Focus",
    message: "Hi Brian, we saw your AWS Certified Cloud Practitioner credential and Django deployment work. We would love to discuss a potential backend role with you!",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    status: "unread"
  }
];

// Health Check
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Analytics GET & Ping
app.get("/api/analytics", (_req: Request, res: Response) => {
  res.json({
    ...analyticsData,
    timestamp: new Date().toISOString()
  });
});

app.post("/api/analytics/ping", (req: Request, res: Response) => {
  analyticsData.totalViews += 1;
  const pathName = req.body?.path || "/";
  analyticsData.recentEvents.unshift({
    type: "Page View",
    timestamp: new Date().toISOString(),
    path: pathName
  });
  if (analyticsData.recentEvents.length > 20) {
    analyticsData.recentEvents.pop();
  }
  res.json({ success: true, totalViews: analyticsData.totalViews });
});

// Contact Form Endpoint
app.post("/api/contact", (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body || {};

  if (!name || !email || !message) {
    res.status(400).json({
      error: "Missing required fields. Please provide name, email, and message."
    });
    return;
  }

  // Simple email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    res.status(400).json({ error: "Please provide a valid email address." });
    return;
  }

  const newMessage: ContactMessage = {
    id: `msg-${Date.now()}`,
    name: String(name).trim(),
    email: String(email).trim(),
    subject: String(subject || "General Inquiry").trim(),
    message: String(message).trim(),
    timestamp: new Date().toISOString(),
    status: "unread"
  };

  contactMessages.unshift(newMessage);
  analyticsData.contactRequests += 1;
  analyticsData.recentEvents.unshift({
    type: "Contact Form Submitted",
    timestamp: new Date().toISOString(),
    path: "/api/contact"
  });

  res.json({
    success: true,
    message: "Thank you! Your message has been received securely. Brian will get back to you shortly.",
    ticketId: newMessage.id
  });
});

// Downloadable Resume Endpoint
app.get("/api/resume/download", (_req: Request, res: Response) => {
  const resumeText = `
===================================================================
BRIAN KIPKOECH
AWS Certified Cloud Practitioner | Backend Developer
Email: kipkoechb704@gmail.com | Phone: +254718009482
Location: Nairobi, Kenya
LinkedIn: linkedin.com/in/brian-kipkoech-18b506351
GitHub: github.com/kipkoechdev
Credly: https://www.credly.com/badges/82b1f207-0d6a-405c-b2e9-a13d6345755a/public_url
===================================================================

PROFESSIONAL SUMMARY
Cloud computing focused backend developer with experience deploying web applications using AWS services
and Django framework. AWS Certified Cloud Practitioner with knowledge in cloud infrastructure, monitoring,
security controls, and scalable application deployment. Strong interest in high availability systems,
automation, and infrastructure reliability.

PROFESSIONAL EXPERIENCE
Student Mentor | eMobilis Mobile Institute of Technology (09/2024 – 12/2024)
- Mentored students in backend development using Python and Django
- Guided deployment of applications to cloud platforms
- Conducted code reviews and debugging support

EDUCATION
- Bachelor's Degree Program, Co-operative University (2027)
  Relevant Coursework: Cloud Computing Fundamentals, Computer Networks, Database Management Systems, Operating Systems, Software Engineering, Information Security Principles
  Key Skills Gained: System architecture understanding, networking concepts, database design, secure software development practices

- Ajira Digital Cloud Computing Program (2025)
  Covered Topics: AWS cloud architecture, compute & storage services, cloud deployment models, monitoring & logging tools, identity and access management
  Practical Training: Hands-on labs using AWS EC2, S3, RDS, IAM, CloudWatch

- Full Stack Web Development, eMobilis Mobile Institute of Technology (2024)
  Covered Topics: Backend development using Python and Django, REST API development, relational database integration, frontend development fundamentals

CLOUD & TECHNICAL SKILLS
- AWS Services: EC2, S3, RDS, IAM, CloudWatch, VPC, Load Balancing, Auto Scaling
- Development: Python, Django, REST API Development, MySQL, HTML, CSS, JavaScript, Bootstrap
- Cloud Security: Identity and Access Management, Access Policies, Encryption Basics, Shared Responsibility Model
- Infrastructure & DevOps: Linux Basics, Application Deployment, Monitoring, Git, CI/CD Concepts, Infrastructure as Code
- Cloud Concepts: High Availability, Fault Tolerance, Deployment Models, Cloud Architecture

CERTIFICATION
AWS Certified Cloud Practitioner
Verify: https://www.credly.com/badges/82b1f207-0d6a-405c-b2e9-a13d6345755a/public_url

PROJECT EXPERIENCE
Cloud-Based Web Application Deployment
- Developed backend applications using Django framework
- Deployed applications on AWS EC2 cloud servers
- Configured Amazon S3 storage for application content
- Implemented databases using Amazon RDS and MySQL
- Applied IAM policies to manage user permissions
- Monitored performance using AWS CloudWatch

CORE COMPETENCIES
- Cloud Infrastructure Support | Team Collaboration | Documentation | Performance Monitoring | System Troubleshooting | Problem Solving
===================================================================
  `.trim();

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="Brian_Kipkoech_AWS_Backend_Developer_Resume.txt"');
  res.send(resumeText);
});

// AI Assistant Route via Gemini API
app.post("/api/ai/ask", async (req: Request, res: Response) => {
  try {
    const userPrompt = req.body?.prompt;
    if (!userPrompt || typeof userPrompt !== "string") {
      res.status(400).json({ error: "Please provide a valid question or prompt." });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Fallback friendly response if API key is missing
      res.json({
        answer: "Thank you for asking! Brian Kipkoech is an AWS Certified Cloud Practitioner and Backend Developer based in Nairobi, Kenya. He specializes in Python, Django, AWS EC2, S3, RDS, IAM, CloudWatch, and scalable REST API development. Feel free to contact him directly at kipkoechb704@gmail.com or +254718009482!"
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const systemInstruction = `
You are the AI Interactive Assistant for Brian Kipkoech's Portfolio.
Brian Kipkoech is an AWS Certified Cloud Practitioner and Backend Developer based in Nairobi, Kenya.
Phone: +254718009482, Email: kipkoechb704@gmail.com
LinkedIn: linkedin.com/in/brian-kipkoech-18b506351, GitHub: github.com/kipkoechdev

Key Background:
- Certification: AWS Certified Cloud Practitioner (Credly verified)
- Core Tech: Python, Django, REST APIs, MySQL, AWS EC2, S3, RDS, IAM, CloudWatch, VPC, Linux, Git
- Mentorship: Student Mentor at eMobilis Mobile Institute of Technology (Python/Django & Cloud Deployment)
- Education: Bachelor's Degree at Co-operative University (Computer Networks, Cloud Computing, DBMS, InfoSec, Software Engineering), Ajira Digital Cloud Computing Program, eMobilis Full Stack Web Dev.
- Project Highlights: Deployed full cloud backend applications on AWS EC2 with MySQL on RDS, Amazon S3 static/media hosting, IAM security policies, and CloudWatch performance monitoring.

Instructions:
Respond concisely, professionally, and enthusiastically in 2-4 sentences max. Always represent Brian positively and encourage contacting him via the contact form or email.
    `.trim();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const answer = response.text || "Brian Kipkoech is an AWS Certified Cloud Practitioner specialized in Python, Django, and cloud infrastructure deployment.";
    res.json({ answer });
  } catch (err: any) {
    console.error("Gemini API error:", err);
    res.json({
      answer: "Brian Kipkoech is an AWS Certified Cloud Practitioner and Backend Developer skilled in Python, Django, AWS EC2, RDS, S3, IAM, and CloudWatch. Reach out via email at kipkoechb704@gmail.com!"
    });
  }
});

// Setup Vite server for development or serve dist for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
