export const onRequestGet = async (context: { env: { GEMINI_API_KEY?: string } }): Promise<Response> => {
  return new Response(
    JSON.stringify({
      status: 'ok',
      platform: 'cloudflare-pages',
      aiConfigured: Boolean(context.env?.GEMINI_API_KEY)
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8'
      }
    }
  );
};
