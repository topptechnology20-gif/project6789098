"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Users, CheckCircle2, AlertCircle } from 'lucide-react'

export default function Contributors() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contributionType: "",
    content: "",
    location: "",
    expertise: ""
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <main className="w-full min-h-screen py-12 px-4">
      <div className="max-w-4xl w-full mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-8 h-8 text-foreground" />
            <h1 className="text-4xl font-bold text-foreground">
              Contribute to OyaPrompt
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Help us build an accurate, unbiased knowledge base about cities, people, villages, countries, and communities worldwide. Your contributions shape the future of AI-powered information.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">Historical Data</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Share accurate historical information about locations, events, and cultural heritage.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">Local Expertise</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Contribute as a local expert about your community, traditions, and unique characteristics.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">Accuracy Review</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Help verify and improve existing information to ensure our knowledge base is unbiased.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Submit Your Contribution</CardTitle>
          </CardHeader>
          <CardContent>
            {submitted && (
              <div className="mb-6 p-4 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-green-900 dark:text-green-100">Thank you!</h3>
                  <p className="text-sm text-green-800 dark:text-green-200">Your contribution has been submitted successfully. Our team will review it shortly.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Contribution Type</label>
                  <select
                    name="contributionType"
                    value={formData.contributionType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select type</option>
                    <option value="historical">Historical Data</option>
                    <option value="cultural">Cultural Information</option>
                    <option value="local">Local Expertise</option>
                    <option value="accuracy">Accuracy Review</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <Input
                  label="Location/Subject"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g., Lagos, Nigeria or Tunde Adebayo"
                  required
                />
              </div>

              <Input
                label="Area of Expertise"
                name="expertise"
                value={formData.expertise}
                onChange={handleChange}
                placeholder="e.g., Architecture, Language, History, Traditional Medicine"
              />

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Your Contribution</label>
                <Textarea
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  placeholder="Share your knowledge, corrections, or information. Include sources where applicable."
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full font-semibold py-3"
              >
                Submit Contribution
              </Button>
            </form>

            <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-blue-900 dark:text-blue-100 mb-1">Data Quality Standards</p>
                <p className="text-blue-800 dark:text-blue-200">All contributions are reviewed for accuracy and bias. We verify sources and cross-reference information to ensure OyaPrompt provides reliable, unbiased knowledge.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 space-y-6">
          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Why Contribute?</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>Help build a more accurate, diverse, and unbiased AI knowledge base</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>Preserve cultural heritage and local history for future generations</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>Ensure your community's voice is heard and represented accurately</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>Be part of a global effort to combat information bias and misinformation</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
