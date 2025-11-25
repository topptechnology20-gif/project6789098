"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function About() {
  return (
    <main className="w-full min-h-screen py-12 px-4">
      <div className="max-w-3xl w-full mx-auto">
        <h1 className="text-4xl font-bold text-foreground mb-2">
          About OyaPrompt
        </h1>
        <p className="text-muted-foreground mb-12">
          Discover the story behind OyaPrompt and our mission to revolutionize AI assistance.
        </p>

        <div className="space-y-6">
          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              OyaPrompt aims to make AI assistance accessible to everyone through natural voice conversation. We believe technology should adapt to how humans communicate, not the other way around.
            </CardContent>
          </Card>

          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Built with ElevenLabs</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                OyaPrompt is powered by ElevenLabs' cutting-edge AI Agents platform, which combines:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Advanced natural language processing</li>
                <li>5,000+ premium AI voices</li>
                <li>Seamless integrations through MCP servers</li>
                <li>Enterprise-grade security and reliability</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Why Voice?</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Voice is the most natural way for humans to communicate. It's faster than typing, more expressive than text, and accessible to everyone. OyaPrompt brings the power of AI to your voice.
            </CardContent>
          </Card>

          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle className="text-foreground">The Future</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              We're constantly expanding OyaPrompt's capabilities. Future updates will include more integrations, advanced customization options, and industry-specific solutions for enterprise users.
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
