import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      )
    }

    const webhookUrl = process.env.N8N_WEBHOOK_URL

    if (!webhookUrl) {
      console.error("N8N_WEBHOOK_URL is not configured")
      return NextResponse.json(
        { error: "Chat service is not configured" },
        { status: 500 }
      )
    }

    // Send request to n8n webhook
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: message,
      }),
    })

    if (!response.ok) {
      console.error("n8n webhook error:", response.status, response.statusText)
      return NextResponse.json(
        { error: "Failed to process message" },
        { status: 500 }
      )
    }

    // n8n can return different response formats - handle common ones
    const contentType = response.headers.get("content-type")
    let data

    if (contentType?.includes("application/json")) {
      data = await response.json()
    } else {
      // If n8n returns plain text
      const text = await response.text()
      data = { response: text }
    }

    // Handle various n8n response formats
    const botResponse =
      data.response ||
      data.output ||
      data.message ||
      data.text ||
      data.result ||
      (typeof data === "string" ? data : JSON.stringify(data))

    return NextResponse.json({ response: botResponse })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
