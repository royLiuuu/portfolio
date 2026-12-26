const expertise = [
  {
    area: "Backend Engineering",
    description: "Java, Spring Boot, Spring WebFlux, microservices, REST APIs, and event-driven architecture.",
  },
  {
    area: "Cloud & Solution Architecture",
    description: "AWS, distributed systems, system design, scalability, high availability, and observability.",
  },
  {
    area: "Payments Engineering",
    description: "Merchant payments, card payments, 3DS, payment tokenisation, network tokens, and banking integrations.",
  },
  {
    area: "AI Engineering",
    description: "Large language models (LLMs), AI agents, RAG, vector databases, LLM evaluation, and AI-assisted software development.",
  },
  {
    area: "Full-Stack Development",
    description: "Python, FastAPI, Next.js, React, and TypeScript.",
  },
  {
    area: "Engineering Excellence",
    description: "Automated testing, CI/CD, technical leadership, code quality, and performance optimisation.",
  },
]

const achievements = [
  "Scaled trading systems to support over 3 million daily transactions.",
  "Architected API gateways supporting 2 million users and approximately 3,000 requests per second per instance.",
  "Reduced search latency by 85%.",
  "Developed AI-powered customer service solutions that reduced manually handled enquiries by 50%.",
  "Established production observability with over 300 custom metrics.",
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t py-16">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <h2 id="about-heading" className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            About
          </h2>
          <p className="text-muted-foreground md:text-lg">
            I am a Senior Software Engineer with over 10 years of experience in backend engineering,
            solution architecture, distributed systems, and cloud-native application development.
          </p>
          <p className="text-muted-foreground md:text-lg">
            At Commonwealth Bank, I contribute to core payment processing, 3-D Secure (3DS) authentication,
            payment instrument tokenisation, network token integration, and direct debit capabilities.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <h3 className="mb-4 text-xl font-semibold">Core expertise</h3>
            <dl className="space-y-3 text-sm">
              {expertise.map(({ area, description }) => (
                <div key={area}>
                  <dt className="font-medium">{area}</dt>
                  <dd className="text-muted-foreground">{description}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="mb-4 text-xl font-semibold">Selected achievements</h3>
            <ul className="list-disc space-y-3 pl-5 text-sm text-muted-foreground">
              {achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
