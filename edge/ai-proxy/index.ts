export default async (request: Request): Promise<Response> => {
  try {
    const { prompt, apiKey } = await request.json() as { prompt: string; apiKey: string }
    if (!apiKey) return new Response('Missing apiKey', { status: 400 })

    const resp = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'qwen-turbo',
        input: { prompt }
      })
    })

    if (!resp.ok) {
      return new Response(await resp.text(), { status: resp.status })
    }

    const data = await resp.json()
    return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
  } catch (e: any) {
    return new Response(e.message, { status: 500 })
  }
}

