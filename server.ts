import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const RECIPIENT_EMAIL =
  process.env.CONTACT_RECIPIENT_EMAIL || 'tayomary592@gmail.com';

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many inquiries sent recently. Please try again in a few minutes.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request body.' });
      return;
    }

    const rawName = typeof body.fullName === 'string' ? body.fullName : '';
    const rawEmail = typeof body.email === 'string' ? body.email : '';
    const rawService = typeof body.service === 'string' ? body.service : '';
    const rawMessage = typeof body.message === 'string' ? body.message : '';

    const fullName = stripHeaderNewlines(rawName).slice(0, 120);
    const email = stripHeaderNewlines(rawEmail).slice(0, 254);
    const service = stripHeaderNewlines(rawService || 'General Inquiry').slice(0, 120);
    const message = rawMessage.trim().slice(0, 4000);

    if (!fullName) {
      res.status(400).json({ ok: false, error: 'Full name is required.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ ok: false, error: 'Valid email address is required.' });
      return;
    }

    if (!message) {
      res.status(400).json({ ok: false, error: 'Message is required.' });
      return;
    }

    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const resendFrom =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      'J.O.U Technologies <onboarding@resend.dev>';
    const sendgridApiKey = process.env.SENDGRID_API_KEY?.trim();
    const sendgridFrom =
      process.env.SENDGRID_FROM_EMAIL?.trim() || RECIPIENT_EMAIL;
    const webhookUrl = process.env.EMAIL_WEBHOOK_URL?.trim();

    const safeNameHtml = escapeHtml(fullName);
    const safeEmailHtml = escapeHtml(email);
    const safeServiceHtml = escapeHtml(service);
    const safeMessageHtml = escapeHtml(message).replace(/\n/g, '<br />');
    const subjectLine = `[J.O.U Inquiry] ${service} — ${fullName}`;
    const plainText = [
      `New website inquiry for J.O.U Technologies International Ltd.`,
      ``,
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Service of Interest: ${service}`,
      ``,
      `Message:`,
      message,
    ].join('\n');
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0F172A;">
        <div style="background: #061428; color: #FFFFFF; padding: 20px 24px; border-radius: 8px 8px 0 0;">
          <h2 style="margin: 0; font-size: 18px;">New Contact Inquiry — J.O.U Technologies</h2>
        </div>
        <div style="border: 1px solid #CBD5E1; border-top: none; padding: 24px; border-radius: 0 0 8px 8px; background: #F8FAFC;">
          <p style="margin: 0 0 12px;"><strong>Name:</strong> ${safeNameHtml}</p>
          <p style="margin: 0 0 12px;"><strong>Email:</strong> ${safeEmailHtml}</p>
          <p style="margin: 0 0 16px;"><strong>Service of Interest:</strong> ${safeServiceHtml}</p>
          <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 6px; padding: 16px;">
            <p style="margin: 0 0 8px; font-weight: bold;">Message:</p>
            <p style="margin: 0; line-height: 1.5;">${safeMessageHtml}</p>
          </div>
        </div>
      </div>
    `;

    if (smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"J.O.U Technologies Website" <${smtpUser}>`,
          to: RECIPIENT_EMAIL,
          replyTo: email,
          subject: subjectLine,
          text: plainText,
          html: htmlBody,
        });

        res.status(200).json({
          ok: true,
          delivered: true,
          configured: true,
          method: 'smtp',
          recipient: RECIPIENT_EMAIL,
        });
        return;
      } catch (err) {
        console.error('Failed to send contact email via SMTP:', err);
        res.status(502).json({
          ok: false,
          error: 'Unable to send email through the SMTP mail server right now.',
        });
        return;
      }
    }

    if (resendApiKey) {
      try {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          signal: AbortSignal.timeout(5000),
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: resendFrom,
            to: [RECIPIENT_EMAIL],
            reply_to: email,
            subject: subjectLine,
            text: plainText,
            html: htmlBody,
          }),
        });

        if (resendRes.ok) {
          res.status(200).json({
            ok: true,
            delivered: true,
            configured: true,
            method: 'resend',
            recipient: RECIPIENT_EMAIL,
          });
          return;
        }
        console.error('Resend API rejected request with status:', resendRes.status);
        res.status(502).json({
          ok: false,
          error: 'Email service rejected the request. Check your Resend API key or sender configuration.',
        });
        return;
      } catch (err) {
        console.error('Resend relay error:', err);
        res.status(502).json({
          ok: false,
          error: 'Unable to reach the email API right now.',
        });
        return;
      }
    }

    if (sendgridApiKey) {
      try {
        const sgRes = await fetch('https://api.sendgrid.com/v3/mail/send', {
          method: 'POST',
          signal: AbortSignal.timeout(5000),
          headers: {
            Authorization: `Bearer ${sendgridApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            personalizations: [{ to: [{ email: RECIPIENT_EMAIL }] }],
            from: { email: sendgridFrom, name: 'J.O.U Technologies Website' },
            reply_to: { email, name: fullName },
            subject: subjectLine,
            content: [
              { type: 'text/plain', value: plainText },
              { type: 'text/html', value: htmlBody },
            ],
          }),
        });

        if (sgRes.ok) {
          res.status(200).json({
            ok: true,
            delivered: true,
            configured: true,
            method: 'sendgrid',
            recipient: RECIPIENT_EMAIL,
          });
          return;
        }
        console.error('SendGrid API rejected request with status:', sgRes.status);
        res.status(502).json({
          ok: false,
          error: 'Email service rejected the request. Check your SendGrid API key or verified sender.',
        });
        return;
      } catch (err) {
        console.error('SendGrid relay error:', err);
        res.status(502).json({
          ok: false,
          error: 'Unable to reach SendGrid right now.',
        });
        return;
      }
    }

    if (webhookUrl) {
      try {
        const parsed = new URL(webhookUrl);
        const hostname = parsed.hostname.toLowerCase();
        const isPrivate =
          hostname === 'localhost' ||
          hostname === '127.0.0.1' ||
          hostname === '169.254.169.254' ||
          hostname.startsWith('10.') ||
          hostname.startsWith('192.168.') ||
          /^172\.(1[6-9]|2\d|3[0-1])\./.test(hostname);

        if (parsed.protocol !== 'https:' || isPrivate) {
          res.status(500).json({
            ok: false,
            error: 'Invalid email webhook configuration.',
          });
          return;
        }

        const hookRes = await fetch(parsed.toString(), {
          method: 'POST',
          signal: AbortSignal.timeout(5000),
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: fullName,
            email,
            service,
            message,
            recipient: RECIPIENT_EMAIL,
            _subject: subjectLine,
            _replyto: email,
          }),
        });

        if (hookRes.ok) {
          res.status(200).json({
            ok: true,
            delivered: true,
            configured: true,
            method: 'webhook',
            recipient: RECIPIENT_EMAIL,
          });
          return;
        }
        console.error('Webhook rejected request with status:', hookRes.status);
        res.status(502).json({
          ok: false,
          error: 'Configured email endpoint rejected the submission.',
        });
        return;
      } catch (err) {
        console.error('Webhook relay error:', err);
        res.status(502).json({
          ok: false,
          error: 'Unable to reach the configured email endpoint.',
        });
        return;
      }
    }

    res.status(200).json({
      ok: true,
      delivered: false,
      configured: false,
      recipient: RECIPIENT_EMAIL,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer();
