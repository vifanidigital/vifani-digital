import { NextResponse } from 'next/server';
import { getServiceByName } from '@/lib/services';
import { getWhatsAppUrl } from '@/lib/whatsapp';

const rateLimitMap = new Map();

function sanitizeText(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[<>]/g, '').replace(/javascript:/gi, '').trim();
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function containsMaliciousContent(text) {
  const urlPattern = /(https?:\/\/|www\.|\.com\/|\.net\/|\.org\/|<script|onclick=|onerror=)/i;
  return urlPattern.test(text);
}

function formatWhatsAppPhone(phone) {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0')) return '255' + digits.slice(1);
  return digits;
}

export async function POST(request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'unknown-ip';
    const now = Date.now();
    const windowMs = 10 * 60 * 1000;

    const record = rateLimitMap.get(ip) || { count: 0, startTime: now };
    if (now - record.startTime < windowMs) {
      if (record.count >= 5) {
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

    if (body.website_url && body.website_url.trim() !== '') {
      return NextResponse.json({ success: true, message: 'Ujumbe umepokelewa.' }, { status: 200 });
    }

    const name = sanitizeText(body.name);
    const email = sanitizeText(body.email).toLowerCase();
    const phone = sanitizeText(body.phone);
    const service = sanitizeText(body.service);
    const message = sanitizeText(body.message);

    const officialPkg = getServiceByName(service);
    const verifiedPrice = officialPkg ? officialPkg.price : 'Kwa Makubaliano (Custom Quote)';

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

    if (containsMaliciousContent(name) || containsMaliciousContent(message)) {
      return NextResponse.json(
        { success: false, message: 'Hairuhusiwi kuambatanisha viungo (links) au alama za kiufundi kwenye fomu.' },
        { status: 400 }
      );
    }

    const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
    if (!resendApiKey) {
      console.error('Contact API Error: RESEND_API_KEY haipo kwenye environment variables.');
      return NextResponse.json(
        { success: false, message: 'Hitilafu ya kimtandao imetokea. Tafadhali jaribu tena au tumia WhatsApp.' },
        { status: 500 }
      );
    }

    const refId = 'VFD-' + Math.floor(100000 + Math.random() * 900000);
    const dateStr = new Date().toLocaleDateString('sw-TZ', {
      timeZone: 'Africa/Dar_es_Salaam',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const clientWaNumber = formatWhatsAppPhone(cleanPhone);

    // 1. Link ya Mteja (Inatumia getWhatsAppUrl kama Navbar na Footer)
    const clientMessage = 'Habari Vifani Digital! Nimetuma ombi lenye kumbukumbu ' + refId + ' (' + service + ').';
    const clientSupportWaUrl = getWhatsAppUrl(clientMessage);

    // 2. Link ya Admin kumjibu mteja moja kwa moja
    const adminMessage = 'Habari ' + name + ', asante kwa kutuma ombi la "' + service + '" (' + refId + ') kwenye tovuti ya Vifani Digital. Mimi ni mtaalamu kutoka Vifani Digital, tuongee kuhusu mradi wako.';
    const adminReplyWaUrl = ['https://', 'wa.me/', clientWaNumber, '?text=', encodeURIComponent(adminMessage)].join('');

    const safeNameHtml = escapeHtml(name);
    const safeServiceHtml = escapeHtml(service);
    const safeMessageHtml = escapeHtml(message);

    const adminHtml = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #f1f5f9; padding: 30px 15px; color: #0f172a;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0;">
          <div style="background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%); padding: 24px 30px; color: #ffffff;">
            <span style="display: inline-block; background-color: #10b981; color: #ffffff; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 20px; text-transform: uppercase;">Ombi Jipya la Mteja</span>
            <h2 style="margin: 10px 0 4px; font-size: 22px;">${safeServiceHtml}</h2>
            <p style="margin: 0; font-size: 13px; color: #cbd5e1;">Kumbukumbu: <strong>${refId}</strong> • ${dateStr}</p>
          </div>
          <div style="padding: 28px 30px;">
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 22px; font-size: 14px;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; width: 38%;">Jina la Mteja:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: 700; color: #0f172a;">${safeNameHtml}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b;">Simu / WhatsApp:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: 700; color: #059669;">${cleanPhone}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b;">Barua Pepe:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #2563eb;">${email}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b;">Huduma:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: 700; color: #0f172a;">${safeServiceHtml}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748b;">Makadirio ya Bei:</td>
                <td style="padding: 10px 0; font-weight: 800; color: #2563eb; font-size: 16px;">${verifiedPrice}</td>
              </tr>
            </table>
            <div style="background-color: #f8fafc; border-left: 4px solid #2563eb; padding: 16px; border-radius: 8px; margin-bottom: 26px;">
              <p style="margin: 0 0 6px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #64748b;">Maelezo ya Mradi Kutoka Kwa Mteja:</p>
              <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #1e293b; white-space: pre-line;">${safeMessageHtml}</p>
            </div>
            <div style="text-align: center;">
              <a href="${adminReplyWaUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; background-color: #10b981; color: #ffffff; text-decoration: none; font-weight: 700; font-size: 14px; padding: 13px 24px; border-radius: 10px; margin: 5px;">
                💬 Jibu Mteja WhatsApp (${cleanPhone})
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
    const clientHtml = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #f1f5f9; padding: 32px 15px; color: #0f172a;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 18px; overflow: hidden; border: 1px solid #e2e8f0;">
          <div style="background: linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%); padding: 32px 30px; text-align: center; color: #ffffff;">
            <div style="font-size: 22px; font-weight: 800; margin-bottom: 6px;">
              Vifani <span style="color: #60a5fa;">Digital</span>
            </div>
            <p style="margin: 0; font-size: 12px; color: #bfdbfe; text-transform: uppercase; letter-spacing: 1.2px;">
              Software, AI & IT Solutions • Tanzania
            </p>
          </div>
          <div style="padding: 32px 30px;">
            <div style="text-align: center; margin-bottom: 24px;">
              <span style="display: inline-block; background-color: #dcfce7; color: #15803d; font-size: 12px; font-weight: 700; padding: 6px 14px; border-radius: 20px;">
                ✓ Tumepokea Ombi Lako Kikamilifu
              </span>
            </div>
            <p style="font-size: 16px; color: #0f172a; margin: 0 0 14px;">
              Habari <strong>${safeNameHtml}</strong>,
            </p>
            <p style="font-size: 14px; line-height: 1.65; color: #334155; margin: 0 0 24px;">
              Asante kwa kuchagua <strong>Vifani Digital</strong>. Tunathibitisha kupokea ombi lako la huduma. Mtaalamu wetu anapitia maelezo yako sasa hivi na atawasiliana nawe ndani ya muda mfupi.
            </p>
            <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
              <p style="margin: 0 0 12px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #64748b;">
                Muhtasari wa Ombi Lako
              </p>
              <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Namba ya Kumbukumbu:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: 700; text-align: right; color: #0f172a;">${refId}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Huduma Uliyochagua:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: 700; text-align: right; color: #1d4ed8;">${safeServiceHtml}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Makadirio ya Gharama:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: 700; text-align: right; color: #059669;">${verifiedPrice}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #64748b;">Namba Yako ya Mawasiliano:</td>
                  <td style="padding: 8px 0; font-weight: 600; text-align: right; color: #0f172a;">${cleanPhone}</td>
                </tr>
              </table>
            </div>
            <div style="margin-bottom: 28px;">
              <p style="margin: 0 0 10px; font-size: 14px; font-weight: 700; color: #0f172a;">Nini Kinafuata Sasa?</p>
              <ul style="margin: 0; padding-left: 18px; font-size: 13px; line-height: 1.7; color: #475569;">
                <li>Mtaalamu wetu atakupigia simu au kukutumia ujumbe WhatsApp kupitia <strong>${cleanPhone}</strong>.</li>
                <li>Tutakupa ushauri wa bure kuhusu muundo bora wa mradi wako.</li>
                <li>Baada ya makubaliano, tunaanza kazi mara moja na kukamilisha kwa muda tulioahidi.</li>
              </ul>
            </div>
            <div style="text-align: center; margin-bottom: 10px;">
              <a href="${clientSupportWaUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; background-color: #10b981; color: #ffffff; text-decoration: none; font-weight: 700; font-size: 14px; padding: 14px 28px; border-radius: 12px;">
                💬 Zungumza Nasi WhatsApp (+255 750 333 572)
              </a>
            </div>
          </div>
          <div style="background-color: #0f172a; padding: 22px 30px; text-align: center; color: #94a3b8; font-size: 12px; line-height: 1.6;">
            <strong style="color: #ffffff;">Vifani Digital</strong> • BRELA Reg. No: 722823<br />
            Iringa, Tanzania • Simu: +255 750 333 572 • info@vifanidigital.com<br />
            <a href="https://vifanidigital.com" style="color: #60a5fa; text-decoration: none;">https://vifanidigital.com</a>
          </div>
        </div>
      </div>
    `;

    const apiDomain = ['api', 'resend', 'com'].join('.');
    const resendEmailsUrl = 'https://' + apiDomain + '/emails';
    const resendContactsUrl = 'https://' + apiDomain + '/contacts';

    const resendHeaders = {
      'Authorization': `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
      'User-Agent': 'VifaniDigital/1.0',
    };

    const sendAdminEmail = fetch(resendEmailsUrl, {
      method: 'POST',
      headers: resendHeaders,
      body: JSON.stringify({
        from: 'Vifani Digital System <info@vifanidigital.com>',
        to: ['info@vifanidigital.com'],
        reply_to: email,
        subject: '🔔 Ombi Jipya [' + refId + ']: ' + service + ' - ' + name,
        text: 'OMBI JIPYA (' + refId + ')\nJina: ' + name + '\nSimu: ' + cleanPhone + '\nEmail: ' + email + '\nHuduma: ' + service + ' (' + verifiedPrice + ')\nWhatsApp Mteja: ' + adminReplyWaUrl + '\nMaelezo: ' + message,
        html: adminHtml,
      }),
    }).then(async (res) => {
      if (!res.ok) {
        throw new Error('Admin Email Error (' + res.status + '): ' + (await res.text()));
      }
    });

    const sendClientEmail = fetch(resendEmailsUrl, {
      method: 'POST',
      headers: resendHeaders,
      body: JSON.stringify({
        from: 'Vifani Digital <info@vifanidigital.com>',
        to: [email],
        reply_to: 'info@vifanidigital.com',
        subject: 'Uthibitisho wa Ombi Lako [' + refId + '] - ' + service + ' | Vifani Digital',
        text: 'Habari ' + name + ',\n\nAsante kwa kuwasiliana na Vifani Digital! Tumepokea ombi lako (' + refId + ') kuhusu "' + service + '" (' + verifiedPrice + ').\n\nZungumza nasi WhatsApp moja kwa moja: ' + clientSupportWaUrl + '\nSimu: +255 750 333 572\nVifani Digital - Iringa, Tanzania',
        html: clientHtml,
      }),
    }).then(async (res) => {
      if (!res.ok) {
        throw new Error('Client Email Error (' + res.status + '): ' + (await res.text()));
      }
    });

    const firstName = name.split(' ')[0] || name;
    const lastName = name.split(' ').slice(1).join(' ') || '';

    const saveToResendAudience = fetch(resendContactsUrl, {
      method: 'POST',
      headers: resendHeaders,
      body: JSON.stringify({
        email: email,
        first_name: firstName,
        last_name: lastName,
        unsubscribed: false,
      }),
    })
      .then(async (res) => {
        if (!res.ok) {
          console.error('Resend Audience API Error:', res.status, await res.text());
        }
      })
      .catch((err) => console.error('Resend Audience Network Error:', err));

    await Promise.all([
      sendAdminEmail,
      sendClientEmail,
      saveToResendAudience,
    ]);

    return NextResponse.json(
      { success: true, referenceId: refId, message: 'Ombi lako limetumwa kikamilifu!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { success: false, message: 'Hitilafu ya kimtandao imetokea. Tafadhali jaribu tena au tumia WhatsApp.' },
      { status: 500 }
    );
  }
}
