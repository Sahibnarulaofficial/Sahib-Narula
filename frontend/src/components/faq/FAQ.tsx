import { useRef, useLayoutEffect } from 'react'
import { gsap } from '@/lib/gsap'

const FAQ_ITEMS = [
  {
    question: 'Who is Sahib Narula?',
    answer:
      'Sahib Narula is an AI Developer and Automation Builder specializing in LLM applications, autonomous AI agents, LangChain, workflow automation, and full-stack engineering with Python, TypeScript, React, and FastAPI.',
  },
  {
    question: 'What does Sahib Narula build?',
    answer:
      'Sahib builds AI-powered products including intelligent chatbot platforms (APTLYST AI), agentic workflow optimizers (REVIVEOPS AI), and full-stack web applications designed for performance, security, and scale.',
  },
  {
    question: 'What technologies does Sahib Narula use?',
    answer:
      'Core stack: Python, TypeScript, React, FastAPI, Node.js, LangChain, LLM APIs, Go, Kubernetes, Prometheus, Docker, TailwindCSS, and Vercel for deployments.',
  },
  {
    question: 'How can I hire or contact Sahib Narula?',
    answer:
      'Reach out via the contact form on this page, email at sahibnarulaofficial@gmail.com, or connect on LinkedIn at linkedin.com/in/sahib-narula-787088357.',
  },
  {
    question: 'What is APTLYST AI?',
    answer:
      'APTLYST AI is an AI-powered customer interaction SaaS platform that enables businesses to build, customize, and deploy intelligent chatbots on their websites — with multi-tenant management, streaming AI runtime, and usage analytics.',
  },
  {
    question: 'What is REVIVEOPS AI?',
    answer:
      'REVIVEOPS AI is an agentic workflow optimizer that actively monitors server infrastructure logs, anticipates hardware limits, and resolves bottlenecks using Go daemons, Prometheus metrics, and Kubernetes log parsing.',
  },
]

export function FAQ() {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef   = useRef<HTMLSpanElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })
      tl.from(labelRef.current, { opacity: 0, y: 15, duration: 0.4 })
      tl.from(headingRef.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.7,
        ease: 'power3.out',
      }, '-=0.2')
      tl.from('.faq-item', {
        opacity: 0,
        y: 20,
        stagger: 0.08,
        duration: 0.5,
        ease: 'power2.out',
      }, '-=0.3')
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="border-t border-brand-detail"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-16 sm:py-24 md:py-32">
        <span
          ref={labelRef}
          className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase block mb-4"
        >
          FAQ / 05
        </span>
        <h2
          id="faq-heading"
          ref={headingRef}
          className="font-orbitron text-2xl sm:text-3xl md:text-5xl font-bold text-content-primary mb-10 sm:mb-16 tracking-tight"
          style={{ clipPath: 'inset(0 0 0% 0)' }}
        >
          COMMON QUESTIONS.
        </h2>

        <dl className="flex flex-col divide-y divide-brand-detail">
          {FAQ_ITEMS.map(({ question, answer }) => (
            <div key={question} className="faq-item py-6 sm:py-8 flex flex-col gap-3">
              <dt className="font-space text-base sm:text-lg font-bold text-content-primary">
                {question}
              </dt>
              <dd className="font-inter text-content-secondary text-[14px] sm:text-[15px] leading-relaxed max-w-3xl">
                {answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
