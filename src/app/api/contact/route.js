import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Rate Limiting rahisi kuzuia spam (Maombi 3 tu kila dakika 10 kwa IP moja)
const rateLimitMap = new Map();

function sanitizeText(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/[<>]/g, '') // Ondoa HTML tags
    .replace(/javascript:/gi, '')
    .trim();
}

function containsMaliciousContent(text) {
  const urlPattern = /(https?:\/\/|www\.|\.com\/|\.net\/|\.org\/|<script|onclick=|onerror=)/i;
  return urlPattern.test(text);
}

export async function POST(request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'unknown-ip';
    const now = Date.now();
    const windowMs = 10 * 60 * 1000; // Dakika 10

    const record = rateLimitMap.get(ip) || { count: 0, startTime: now };
    if (now - record.startTime < windowMs) {
      if (record.count >= 3) {
        return NextResponse.json(
          { success: false, message: 'Umetuma maombi mengi kwa muda mfupi. Tafadhali subiri dakika chache.' },
          { status: 429 }
        );
      }
      record.count += 1;
    } else {
      record.count = 1;
      record.startTime = now;
    }
    rateLimitMap.set(ip, record);

    const body = await request.json();

    // 1. Honeypot Check (Kama bot imejaza kisanduku kilichofichwa)
    if (body.website_url && body.website_url.trim() !== '') {
      return NextResponse.json({ success: true, message: 'Ujumbe umepokelewa.' }, { status: 200 });
    }

    // 2. Safisha taarifa (Sanitization)
    const name = sanitizeText(body.name);
    const email = sanitizeText(body.email).toLowerCase();
    const phone = sanitizeText(body.phone);
    const service = sanitizeText(body.service);
    const price = sanitizeText(body.price);
    const message = sanitizeText(body.message);

    // 3. Hakikisha vipengele vyote vimejazwa
    if (!name || name.length < 3 || name.length > 80) {
      return NextResponse.json({ success: false, message: 'Tafadhali weka jina sahihi (herufi 3 - 80).' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json({ success: false, message: 'Tafadhali weka anwani sahihi ya barua pepe.' }, { status: 400 });
    }

    const phoneRegex = /^(\+255|0)[67]\d{8}$/;
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!phoneRegex.test(cleanPhone)) {
      return NextResponse.json({ success: false, message: 'Weka namba sahihi ya simu ya Tanzania (mfano: 0750333572).' }, { status: 400 });
    }

    if (!message || message.length < 15 || message.length > 1000) {
      return NextResponse.json({ success: false, message: 'Maelezo ya mradi yanapaswa kuwa na herufi 15 hadi 1000.' }, { status: 400 });
    }

    // 4. Zuia Links / URLs na Scripts zisizofaa
    if (containsMaliciousContent(name) || containsMaliciousContent(message)) {
      return NextResponse.json(
        { success: false, message: 'Hairuhusiwi kuambatanisha viungo (links) au alama za kiufundi kwenye fomu.' },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email kwenda Vifani Digital
    const adminMail = {
      from: `"Vifani Digital Website" <${process.env.EMAIL_USER}>`,
      to: 'vifanidigital@gmail.com',
      subject: `Ombi Jipya: ${service} ${price ? `(${price})` : ''} - ${name}`,
      text: `
        OMBI JIPYA LA HUDUMA - VIFANI DIGITAL
        ======================================
        Jina la Mteja: ${name}
        Simu/WhatsApp: ${cleanPhone}
        Barua Pepe: ${email}
        Huduma/Kifurushi: ${service}
        Makadirio ya Bei: ${price || 'Kwa Makubaliano'}
        
        Maelezo ya Mteja:
        ${message}
      `,
    };

    // Email ya Uthibitisho (Auto-Reply) kwa Mteja
    const clientAutoReply = {
      from: `"Vifani Digital" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Tumepokea Ombi Lako - ${service} | Vifani Digital`,
      text: `
        Habari ${name},

        Asante kwa kuwasiliana na Vifani Digital! Tumepokea ombi lako kuhusu "${service}" ${price ? `(${price})` : ''}.

        Timu yetu inapitia maelezo yako na itawasiliana nawe kupitia namba yako ya simu (${cleanPhone}) ndani ya muda mfupi.

        Kwa mawasiliano ya haraka zaidi, piga simu au tuma WhatsApp: +255 750 333 572.

        Wako katika teknolojia,
        Timu ya Vifani Digital
        Iringa, Tanzania
      `,
    };

    await Promise.all([
      transporter.sendMail(adminMail),
      transporter.sendMail(clientAutoReply),
    ]);

    return NextResponse.json({ success: true, message: 'Ombi lako limetumwa kikamilifu!' }, { status: 200 });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { success: false, message: 'Hitilafu ya kimtandao imetokea. Tafadhali jaribu tena au tumia WhatsApp.' },
      { status: 500 }
    );
  }
}

