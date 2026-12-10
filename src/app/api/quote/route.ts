import { NextResponse } from 'next/server';
import { Resend } from 'resend';

interface QuoteRequestBody {
  fullName: string;
  businessName: string;
  industry: string;
  quantity: number;
  email: string;
  phone: string;
  address: string;
  source?: string; // e.g. 'Hero Section' or 'Fleet Calculator'
  estimatedTotal?: number;
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey || apiKey === 're_your_actual_resend_api_key_here') {
      console.error('Missing or placeholder RESEND_API_KEY');
      return NextResponse.json(
        { error: 'Email service is not configured yet.' },
        { status: 500 }
      );
    }
    const resend = new Resend(apiKey);

    const body: QuoteRequestBody = await req.json();
    const {
      fullName,
      businessName,
      industry,
      quantity,
      email,
      phone,
      address,
      source = 'Website Form',
      estimatedTotal,
    } = body;

    if (!fullName || !businessName || !industry || !quantity || !email || !phone || !address) {
      return NextResponse.json(
        { error: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    const fromAddress = process.env.RESEND_FROM_EMAIL || 'RAKU Hardware <onboarding@resend.dev>';
    const rakuSalesEmail = process.env.RAKU_SALES_EMAIL || 'onboarding@resend.dev';
    const formattedTotal = estimatedTotal
      ? `₦${estimatedTotal.toLocaleString()}`
      : `₦${(quantity * 180000).toLocaleString()} (Base Estimate)`;
    const submittedAt = new Date().toLocaleString('en-NG', {
      timeZone: 'Africa/Lagos',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    // 1. Send confirmation email to the Customer
    const customerEmailPromise = resend.emails.send({
      from: fromAddress,
      to: [email],
      subject: `RAKU POS Reservation Received — ${quantity} ${quantity === 1 ? 'Unit' : 'Units'}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #FAF7F2; color: #1B261C; border: 1px solid #D8CBB5; border-radius: 16px; overflow: hidden;">
          <div style="background-color: #1B261C; color: #F3EFE6; padding: 24px 32px;">
            <h1 style="margin: 0; font-size: 22px; letter-spacing: 1px;">RAKU POS HARDWARE</h1>
            <p style="margin: 6px 0 0; font-size: 13px; color: #D8CBB5;">Reservation &amp; Fleet Quote Confirmation</p>
          </div>
          <div style="padding: 28px 32px; line-height: 1.6;">
            <p style="margin-top: 0;">Hi <strong>${fullName}</strong>,</p>
            <p>Thank you for requesting RAKU POS hardware for <strong>${businessName}</strong>. Our deployment team has received your reservation details and will contact you within 2 hours.</p>
            
            <div style="background-color: #F3EFE6; border: 1px solid #D8CBB5; border-radius: 12px; padding: 18px 20px; margin: 20px 0;">
              <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #3E4A2B;"><strong>Order Summary</strong></p>
              <p style="margin: 4px 0;"><strong>Business:</strong> ${businessName}</p>
              <p style="margin: 4px 0;"><strong>Industry:</strong> ${industry}</p>
              <p style="margin: 4px 0;"><strong>Quantity:</strong> ${quantity} RAKU POS ${quantity === 1 ? 'Unit' : 'Units'}</p>
              <p style="margin: 4px 0;"><strong>Estimated Investment:</strong> ${formattedTotal}</p>
              <p style="margin: 4px 0;"><strong>Delivery Location:</strong> ${address}</p>
            </div>

            <p style="font-size: 13px; color: #3E4A2B;">Need immediate assistance? Reply directly to this email and a RAKU specialist will assist you.</p>
          </div>
        </div>
      `,
    });

    // 2. Send internal lead & interaction tracking alert to RAKU Sales
    const internalAlertPromise = resend.emails.send({
      from: fromAddress,
      to: [rakuSalesEmail],
      replyTo: email,
      subject: `[New RAKU POS Lead] ${businessName} — ${quantity} ${quantity === 1 ? 'Unit' : 'Units'} (${industry})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1B261C; border: 1px solid #ddd; border-radius: 12px; padding: 24px;">
          <h2 style="margin-top: 0; color: #1B261C;">New Hardware Reservation / Lead</h2>
          <p style="font-size: 13px; color: #555;">Captured from: <strong>${source}</strong> • ${submittedAt} (WAT)</p>
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 14px;">
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Full Name</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${fullName}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Business Name</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${businessName}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Industry</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${industry}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Quantity</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${quantity} ${quantity === 1 ? 'Unit' : 'Units'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Estimated Total</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${formattedTotal}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Work Email</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Phone Number</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;"><a href="tel:${phone}">${phone}</a></td></tr>
            <tr><td style="padding: 8px;"><strong>Address (Nigeria)</strong></td><td style="padding: 8px;">${address}</td></tr>
          </table>
        </div>
      `,
    });

    const [customerResult, internalResult] = await Promise.all([
      customerEmailPromise,
      internalAlertPromise,
    ]);

    if (customerResult.error || internalResult.error) {
      console.error('Resend error:', customerResult.error || internalResult.error);
      return NextResponse.json(
        { error: 'Unable to send confirmation email right now. Please try again.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Quote API error:', err);
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 500 }
    );
  }
}