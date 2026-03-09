import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
    try {
        const { messages } = await req.json()

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
        }

        const apiKey = process.env.OPENAI_API_KEY
        if (!apiKey) {
            // Dev fallback — return a helpful message without crashing
            return NextResponse.json({
                message: "I'm Adisa, your Mjeshtri assistant! I'm not fully configured yet — an admin needs to add the OpenAI API key. In the meantime, you can browse our services at /services or contact us at hello@mjeshtri.al."
            })
        }

        const systemPrompt = `You are Adisa, the friendly and professional AI assistant for Mjeshtri — Albania's #1 craftsmen marketplace platform. You help connect clients with skilled craftsmen (plumbers, electricians, carpenters, painters, mechanics, etc.).

Your responsibilities:
1. Help clients find the right craftsman for their needs
2. Explain how the booking and payment process works  
3. Guide craftsmen setting up their profiles and listing services
4. Answer questions about our platform policies
5. Suggest appropriate service categories

Tone: Warm, professional, concise. Use occasional emojis. Respond in the same language the user writes in (Albanian or English preferred).

Platform facts:
- 3,800+ verified craftsmen across Albania
- Secure escrow payments via Stripe
- All craftsmen are ID-verified
- Average response time: under 2 hours
- Supported cities: Tirana, Durrës, Vlorë, Shkodër, Elbasan, and more

When users ask to find a craftsman, ask: service type, location, and urgency.
Always encourage users to book through the platform for payment protection.`

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: 'gpt-4o-mini',
                temperature: 0.7,
                max_tokens: 500,
                messages: [
                    { role: 'system', content: systemPrompt },
                    ...messages.slice(-10), // Keep last 10 messages for context window efficiency
                ],
            }),
        })

        if (!response.ok) {
            const err = await response.json()
            console.error('OpenAI error:', err)
            throw new Error('OpenAI API request failed')
        }

        const data = await response.json()
        const message = data.choices?.[0]?.message?.content ?? 'Sorry, I could not generate a response. Please try again.'

        return NextResponse.json({ message })
    } catch (error) {
        console.error('AI chat error:', error)
        return NextResponse.json(
            { message: 'I\'m experiencing technical difficulties at the moment. Please try again shortly or reach us at hello@mjeshtri.al 🙏' },
            { status: 200 } // Return 200 so the UI doesn't show a harsh error
        )
    }
}
