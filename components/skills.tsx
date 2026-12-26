"use client"

import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const skillGroups = [
  {
    id: "core",
    label: "Core",
    skills: [
      "Java",
      "Spring Boot",
      "Amazon Web Services (AWS)",
      "Microservices",
      "Distributed Systems",
      "Solution Architecture",
      "Electronic Payment Processing",
      "Spring WebFlux",
      "Event Driven Programming",
      "Python (Programming Language)",
    ],
  },
  {
    id: "specialisations",
    label: "Specialisations",
    skills: [
      "Systems Design",
      "REST APIs",
      "Payment Gateways",
      "Card Payments",
      "Payment Tokenization",
      "3D Secure",
      "Network Tokenization",
      "Large Language Models (LLM)",
      "Generative AI",
      "AI Agents",
      "Reactive Programming",
      "Apache Kafka",
      "AWS Lambda",
      "Amazon DynamoDB",
      "Amazon SQS",
    ],
  },
  {
    id: "platforms",
    label: "Platforms & Tools",
    skills: [
      "Amazon EventBridge",
      "API Gateway",
      "Docker Products",
      "Continuous Integration and Continuous Delivery (CI/CD)",
      "FastAPI",
      "Retrieval-Augmented Generation (RAG)",
      "LangChain",
      "Vector Databases",
      "LLM Evaluation",
      "Prompt Engineering",
      "Claude Code",
      "Amazon ECS",
      "Amazon S3",
      "Spring Framework",
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    skills: [
      "Spring Data",
      "Spring MVC",
      "Spring Statemachine",
      "High Availability (HA)",
      "Redis",
      "MySQL",
      "SQL",
      "Elasticsearch",
      "MongoDB",
      "Remote Procedure Call (RPC)",
      "Prometheus.io",
      "Grafana",
      "Elastic Stack (ELK)",
      "Software Design",
      "Test Automation",
      "Behavior-Driven Development (BDD)",
      "Cucumber",
      "JUnit",
      "Software Testing",
      "Git",
      "Jenkins",
      "JMeter",
      "Code Review",
      "Team Leadership",
      "Software Documentation",
    ],
  },
  {
    id: "full-stack",
    label: "Full Stack & Data",
    skills: [
      "Full-Stack Development",
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Vue.js",
      "Front-End Development",
      "CSS",
      "HTML",
      "HBase",
      "Apache Storm",
      "Memcached",
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-16">
      <div className="container px-4 md:px-6">
        <h2 id="skills-heading" className="text-center text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Technical Skills
        </h2>
        <Tabs defaultValue="core" className="mx-auto mt-10 max-w-5xl">
          <TabsList aria-label="Skill groups" className="grid h-auto w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {skillGroups.map(({ id, label }) => (
              <TabsTrigger key={id} value={id} className="whitespace-normal text-center">
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          {skillGroups.map(({ id, skills }) => (
            <TabsContent key={id} value={id} className="mt-6">
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li key={skill}>
                    <Badge variant="secondary" className="px-3 py-1 text-sm">
                      {skill}
                    </Badge>
                  </li>
                ))}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
