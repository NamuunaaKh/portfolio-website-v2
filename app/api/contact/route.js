import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const { firstName, lastName, email, reasons, message } = await req.json();

    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>", // change once you verify a domain
      to: "nk3484@nyu.edu",
      subject: `New message from ${firstName} ${lastName}`,
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; background: #f8f7f4; border-radius: 16px;">
          <h2 style="font-size: 1.4rem; margin-bottom: 24px; color: #0e0e0e;">New contact form submission</h2>

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #9a9a97; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em; border-bottom: 1px solid #e8e7e3; width: 120px;">Name</td>
              <td style="padding: 10px 0; color: #0e0e0e; border-bottom: 1px solid #e8e7e3;">${firstName} ${lastName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #9a9a97; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em; border-bottom: 1px solid #e8e7e3;">Email</td>
              <td style="padding: 10px 0; color: #0e0e0e; border-bottom: 1px solid #e8e7e3;"><a href="mailto:${email}" style="color: #0e0e0e;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #9a9a97; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em; border-bottom: 1px solid #e8e7e3;">Reason</td>
              <td style="padding: 10px 0; color: #0e0e0e; border-bottom: 1px solid #e8e7e3;">${reasons?.join(", ") || "—"}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #9a9a97; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em;">Message</td>
              <td style="padding: 10px 0; color: #0e0e0e;">${message || "—"}</td>
            </tr>
          </table>
        </div>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}