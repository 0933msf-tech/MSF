import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { idea, platform } = await req.json();
    if (!idea || idea.length < 3) {
      return NextResponse.json({ error: "اكتب فكرة أوضح" }, { status: 400 });
    }

    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: `أنت كاتب محتوى عربي محترف. اكتب منشوراً واحداً فقط لمنصة ${platform}.
- إن كانت الفكرة عن بيع: اذكر العرض بوضوح وادعُ للتواصل.
- استخدم العربية السورية البسيطة إن كانت الفكرة سورية.
- لا تستخدم فصحى ثقيلة.
- بين 40-80 كلمة مع إيموجي مناسب.`,
          },
          { role: "user", content: idea },
        ],
        temperature: 0.7,
        max_tokens: 300,
      }),
    });

    const data = await res.json();
    const post = data.choices?.[0]?.message?.content;
    if (!post) return NextResponse.json({ error: "فشل الإنشاء" }, { status: 500 });
    return NextResponse.json({ post });
  } catch {
    return NextResponse.json({ error: "خطأ في السيرفر" }, { status: 500 });
  }
}
