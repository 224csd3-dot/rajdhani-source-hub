import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface InquiryRequest {
  name: string;
  email: string;
  phone: string;
  productInterest: string;
  message: string;
}

serve(async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, productInterest, message }: InquiryRequest = await req.json();

    console.log("Received inquiry from:", name, email);

    // Send notification email to company
    const companyEmailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Rajdhani Poly Tech <onboarding@resend.dev>",
        to: ["parikhsmit1105@gmail.com"], // Temporary: using your Resend account email until domain is verified
        subject: `New Inquiry: ${productInterest || "General"} - ${name}`,
        html: `
          <h1>New Customer Inquiry</h1>
          <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Name</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Email</td>
              <td style="padding: 10px; border: 1px solid #ddd;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Phone</td>
              <td style="padding: 10px; border: 1px solid #ddd;"><a href="tel:${phone}">${phone}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Product Interest</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${productInterest || "Not specified"}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Message</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${message}</td>
            </tr>
          </table>
          <p style="margin-top: 20px; color: #666;">
            Received at: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST
          </p>
        `,
      }),
    });

    const companyEmailData = await companyEmailRes.json();
    console.log("Company email response:", companyEmailData);

    // Send confirmation email to customer
    const customerEmailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Rajdhani Poly Tech <onboarding@resend.dev>",
        to: ["parikhsmit1105@gmail.com"], // Temporary: customer emails also go to you until domain is verified
        subject: "Thank you for your inquiry - Rajdhani Poly Tech",
        html: `
          <h1>Thank you for contacting us, ${name}!</h1>
          <p>We have received your inquiry regarding <strong>${productInterest || "our products"}</strong>.</p>
          <p>Our team will review your message and get back to you within 24 hours.</p>
          <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;" />
          <h3>Your Message:</h3>
          <p style="background: #f5f5f5; padding: 15px; border-radius: 5px;">${message}</p>
          <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;" />
          <p><strong>Rajdhani Poly Tech</strong></p>
          <p>C-1-B/1915, G.I.D.C., Halol 389350<br/>
          Dist. Panchmahal, Gujarat, India</p>
          <p>Phone: <a href="tel:+918140499728">+91 81404 99728</a><br/>
          Email: <a href="mailto:info@rajdhanipolytech.com">info@rajdhanipolytech.com</a></p>
        `,
      }),
    });

    const customerEmailData = await customerEmailRes.json();
    console.log("Customer email response:", customerEmailData);

    if (!companyEmailRes.ok) {
      throw new Error(companyEmailData.message || "Failed to send email to company");
    }

    return new Response(
      JSON.stringify({ success: true, message: "Inquiry sent successfully" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-inquiry function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
