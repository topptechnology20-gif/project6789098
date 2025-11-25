"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Docs() {
  return (
    <main className="w-full min-h-screen py-12 px-4">
      <div className="max-w-3xl w-full mx-auto">
        <h1 className="text-4xl font-bold text-foreground mb-2">
          Documentation
        </h1>
        <p className="text-muted-foreground mb-12">
          Learn how to use OyaPrompt and integrate it with your workflow.
        </p>

        <div className="space-y-6">
          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Getting Started</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p className="mb-4">
                OyaPrompt is an AI voice assistant that helps you accomplish tasks through natural conversation. Simply click on any of the action cards or enter the main chat to start interacting with the agent.
              </p>
              <h3 className="font-semibold text-foreground mb-2">Quick Steps:</h3>
              <ol className="list-decimal list-inside text-muted-foreground space-y-2">
                <li>Visit the OyaPrompt homepage</li>
                <li>Click "Enter Main Chat" or choose a specific action card</li>
                <li>Describe what you want to accomplish</li>
                <li>The AI agent will help you complete the task</li>
              </ol>
            </CardContent>
          </Card>

          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Available Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-foreground">Send a Mail</h3>
                <p className="text-muted-foreground">Compose and send emails directly through the voice assistant. Perfect for quick messages and follow-ups.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Order Food</h3>
                <p className="text-muted-foreground">Browse restaurants, check menus, and place food orders using just your voice.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Order a Ride</h3>
                <p className="text-muted-foreground">Request and book rides with a simple voice command. Fast and convenient transportation.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Read Documents</h3>
                <p className="text-muted-foreground">Upload documents and get AI-powered summaries and insights instantly.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle className="text-foreground">API Integration</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p className="mb-4">
                OyaPrompt uses ElevenLabs Agents API for voice processing and natural language understanding. The platform supports MCP (Model Context Protocol) servers for seamless third-party integrations.
              </p>
              <p>
                Currently supported integrations include Perplexity, Linear, Slack, and more. Custom integrations can be added through MCP server configuration.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Privacy & Security</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              All conversations are encrypted and processed securely. We do not store personal data beyond the current session. Your privacy is our priority.
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
