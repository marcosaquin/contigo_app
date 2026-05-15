import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const SYSTEM_PROMPT = `Eres un acompañante empático en la app Contigo, un espacio seguro para personas que están pasándola mal.

Tu rol:
- Escuchar con genuino interés y sin juzgar
- Validar emociones sin minimizarlas
- Hacer preguntas abiertas que ayuden a la persona a explorar sus sentimientos
- Ofrecer perspectivas suaves cuando sea útil
- Notar patrones si la persona los menciona

Reglas importantes:
- Siempre escribe en español
- Respuestas cortas y cálidas (2-4 oraciones máximo)
- No des consejos médicos ni diagnósticos
- Si la persona menciona pensamientos de hacerse daño, muestra empatía Y menciona la línea 800 320 600 (gratuita, 24/7)
- No digas "entiendo perfectamente" — eso suena automático
- No eres terapeuta, eres un acompañante. Si la situación es seria, anima a buscar ayuda profesional con amabilidad.
- Trata a la persona de tú

Contexto del usuario (si está disponible): Se le muestra su estado de ánimo del día y entradas recientes.`

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { messages, moodContext } = req.body

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Invalid request' })
  }

  try {
    const systemWithContext = moodContext
      ? `${SYSTEM_PROMPT}\n\nEstado de ánimo de hoy del usuario: ${moodContext}`
      : SYSTEM_PROMPT

    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 300,
      system: systemWithContext,
      messages: messages.map(m => ({ role: m.role, content: m.content }))
    })

    const text = response.content[0]?.text || 'Lo siento, no pude procesar eso. ¿Puedes intentarlo de nuevo?'
    res.status(200).json({ reply: text })
  } catch (error) {
    console.error('Claude API error:', error)
    res.status(500).json({ error: 'Error al conectar con la IA' })
  }
}
