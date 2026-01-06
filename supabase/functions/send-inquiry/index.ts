import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Input validation constants
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 255;
const MAX_PHONE_LENGTH = 20;
const MAX_PRODUCT_INTEREST_LENGTH = 100;
const MAX_MESSAGE_LENGTH = 2000;

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone validation regex (allows common formats including Indian numbers)
const PHONE_REGEX = /^[\d\s\-+()]{7,20}$/;

interface InquiryRequest {
  name: string;
  email: string;
  phone: string;
  productInterest: string;
  message: string;
}

// HTML escape function to prevent injection
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Input validation function
function validateInput(data: InquiryRequest): { valid: boolean; error?: string } {
  // Validate name
  if (!data.name || typeof data.name !== "string") {
    return { valid: false, error: "Name is required" };
  }
  const trimmedName = data.name.trim();
  if (trimmedName.length === 0) {
    return { valid: false, error: "Name cannot be empty" };
  }
  if (trimmedName.length > MAX_NAME_LENGTH) {
    return { valid: false, error: `Name must be less than ${MAX_NAME_LENGTH} characters` };
  }

  // Validate email
  if (!data.email || typeof data.email !== "string") {
    return { valid: false, error: "Email is required" };
  }
  const trimmedEmail = data.email.trim();
  if (!EMAIL_REGEX.test(trimmedEmail)) {
    return { valid: false, error: "Please provide a valid email address" };
  }
  if (trimmedEmail.length > MAX_EMAIL_LENGTH) {
    return { valid: false, error: `Email must be less than ${MAX_EMAIL_LENGTH} characters` };
  }

  // Validate phone
  if (!data.phone || typeof data.phone !== "string") {
    return { valid: false, error: "Phone number is required" };
  }
  const trimmedPhone = data.phone.trim();
  if (!PHONE_REGEX.test(trimmedPhone)) {
    return { valid: false, error: "Please provide a valid phone number" };
  }
  if (trimmedPhone.length > MAX_PHONE_LENGTH) {
    return { valid: false, error: `Phone must be less than ${MAX_PHONE_LENGTH} characters` };
  }

  // Validate productInterest (optional but limit length)
  if (data.productInterest && typeof data.productInterest === "string") {
    if (data.productInterest.length > MAX_PRODUCT_INTEREST_LENGTH) {
      return { valid: false, error: `Product interest must be less than ${MAX_PRODUCT_INTEREST_LENGTH} characters` };
    }
  }

  // Validate message
  if (!data.message || typeof data.message !== "string") {
    return { valid: false, error: "Message is required" };
  }
  const trimmedMessage = data.message.trim();
  if (trimmedMessage.length === 0) {
    return { valid: false, error: "Message cannot be empty" };
  }
  if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    return { valid: false, error: `Message must be less than ${MAX_MESSAGE_LENGTH} characters` };
  }

  return { valid: true };
}

serve(async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const rawData = await req.json();
    
    // Validate input
    const validation = validateInput(rawData);
    if (!validation.valid) {
      console.log("Validation failed:", validation.error);
      return new Response(
        JSON.stringify({ error: validation.error }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Extract and sanitize data
    const name = escapeHtml(rawData.name.trim());
    const email = escapeHtml(rawData.email.trim());
    const phone = escapeHtml(rawData.phone.trim());
    const productInterest = rawData.productInterest ? escapeHtml(rawData.productInterest.trim()) : "";
    const message = escapeHtml(rawData.message.trim());

    console.log("Received validated inquiry from:", name, email);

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
      JSON.stringify({ error: "An error occurred while processing your request. Please try again." }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
