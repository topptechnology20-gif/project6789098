"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card"

export default function FAQ() {
  const faqs = [
    {
      question: "What is OyaPrompt?",
      answer: "OyaPrompt is an AI-powered voice assistant built with ElevenLabs Agents that helps you accomplish tasks through natural conversation, from sending emails to ordering food and rides."
    },
    {
      question: "How do I start a conversation?",
      answer: "Click on the 'Enter Main Chat' button or any of the CTA cards on the landing page. You can then interact with the voice assistant to accomplish your desired task."
    },
    {
      question: "What tasks can the agent help with?",
      answer: "Currently, OyaPrompt supports sending emails, ordering food, ordering rides, and reading/summarizing documents. More integrations coming soon."
    },
    {
      question: "Is my data secure?",
      answer: "Yes, all conversations are encrypted and processed securely through ElevenLabs' infrastructure. We never store personal data beyond the current session."
    },
    {
      question: "Can I customize the AI voice?",
      answer: "Yes, ElevenLabs offers access to 5,000+ voices. You can select your preferred voice from our library or clone your own."
    },
    {
      question: "What are MCP servers?",
      answer: "MCP (Model Context Protocol) servers allow OyaPrompt to connect to external services and APIs, enabling seamless integrations with tools like Perplexity, Linear, and Slack."
    }
  ]

  return (
    <main className="w-full min-h-screen flex items-center justify-center py-12 px-4">
      <div className="max-w-3xl w-full">
        <h1 className="text-4xl font-bold text-foreground mb-2 text-center">
          Frequently Asked Questions
        </h1>
        <p className="text-muted-foreground text-center mb-12">
          Find answers to common questions about OyaPrompt and how to use it.
        </p>

        <Card className="bg-card border border-border">
          <CardContent className="p-0">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b border-border last:border-b-0">
                  <AccordionTrigger className="text-foreground font-semibold hover:text-foreground/80 py-4 px-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground px-6 pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
