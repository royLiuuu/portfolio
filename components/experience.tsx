"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Experience() {
  const experiences = [
    {
      company: "Commonwealth Bank, Sydney",
      position: "Senior Software Engineer",
      period: "Feb 2026 - Present",
      description: [
        "Designed and developed cloud-native backend services for a merchant payments platform, supporting core payment processing, card payments, payment instrument management, and banking integrations.",
        "Contributed to the implementation of 3-D Secure (3DS) authentication, payment instrument tokenisation, and network token integration, enhancing payment security and supporting modern card payment capabilities.",
        "Engineered scalable microservices using Java 25, Spring Boot, Spring WebFlux, and AWS, leveraging DynamoDB, SQS, Lambda, EventBridge, Secrets Manager, and SSM Parameter Store.",
        "Developed secure BECS direct debit capabilities, covering mandate lifecycle management, transaction processing, and SFTP-based banking integrations.",
        "Established comprehensive automated testing across unit, integration, BDD, and contract testing, leveraging Cucumber and GitHub Actions to strengthen API reliability and CI/CD delivery.",
        "Applied AI-assisted engineering workflows using Claude Code, custom Agent Skills, and prompt engineering to accelerate technical discovery, software development, refactoring, and code review.",
      ],
      technologies: ["Java 25", "Spring Boot", "Spring WebFlux", "AWS", "Merchant Payments", "3DS", "Payment Tokenisation", "Cucumber", "Claude Code"],
    },
    {
      company: "Racial Justice Centre, Sydney",
      position: "Software Engineer (Volunteer)",
      period: "Nov 2024 - Present",
      description:
        "Developed and maintained organization website using WordPress, Divi framework, and custom JavaScript/HTML/CSS. Administered Salesforce CRM system and provided comprehensive IT support. Delivered complete end-to-end fundraising solution and led website refactoring project that resulted in modernized user interface.",
      technologies: ["WordPress", "Divi", "JavaScript", "HTML", "CSS", "Salesforce", "Figma"],
    },
    {
      company: "KidsFirst, Sydney",
      position: "Technology Specialist",
      period: "Nov 2023 - Mar 2026",
      description:
        "Led technology selection and designed AWS infrastructure, reviewing API and database designs. Architected and built an AI evaluation platform with React, Next.js, and TypeScript, including role-based access control, AI parameter management, and a dual evaluation system that reduced assessment time by 60%.",
      technologies: ["React", "Next.js", "TypeScript", "AWS", "Solution Architecture", "LLM Evaluation", "RBAC"],
    },
    {
      company: "Shanghai Ninerun Network Technology Co., Ltd.",
      position: "Senior Software Engineer",
      period: "Nov 2021 - July 2024",
      description:
        "Led development team for secondhand collectible trading application serving 100,000+ active users. Spearheaded customer service AI project utilizing LLM technology and microservices architecture. Architected monitoring infrastructure with 300+ custom metrics and refactored core trading module handling 3 million daily transactions.",
      technologies: ["Java 19", "Spring Boot", "Python 3", "Flask", "LLM", "Vector Databases", "Microservices", "Grafana"],
    },
    {
      company: "Shanghai Lianshang Network Technology Co., Ltd.",
      position: "Senior Software Engineer",
      period: "Feb 2018 - Sep 2021",
      description:
        "Designed core infrastructure systems for instant messaging application serving 2 million users. Led cross-functional collaboration to architect Content Moderation Platform and promoted to team lead. Orchestrated microservices architecture supporting high-throughput messaging infrastructure.",
      technologies: ["Java 8", "Spring Boot", "Dubbo", "Microservices", "API Gateway", "Kafka"],
    },
    {
      company: "BiliBili Inc.",
      position: "Software Engineer",
      period: "Nov 2015 - Sep 2017",
      description:
        "Designed and developed Java backend services for PGC platform serving 60 million daily active users. Enhanced notification system performance achieving 720x improvement and built real-time data processing pipeline for analytics using distributed architecture.",
      technologies: ["Java 8", "Spring Boot", "Kafka", "Apache Storm", "HBase", "Microservices"],
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section id="experience" className="py-16 bg-muted/40">
      <div className="container px-4 md:px-6">
        <motion.div
          className="flex flex-col items-center justify-center space-y-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Work Experience</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              My professional journey and roles in the tech industry
            </p>
          </div>
        </motion.div>

        <motion.div
          className="mt-12 space-y-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {experiences.map((exp) => (
            <motion.div key={exp.company} variants={item}>
              <Card>
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <CardTitle>{exp.position}</CardTitle>
                      <CardDescription className="text-base font-medium">{exp.company}</CardDescription>
                    </div>
                    <Badge variant="outline" className="w-fit">
                      {exp.period}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {Array.isArray(exp.description) ? (
                    <ul className="mb-4 list-disc space-y-2 pl-5">
                      {exp.description.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  ) : (
                    <p className="mb-4">{exp.description}</p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
