/** Resend transactional email — purchase receipts and magic-link sign-in only. */
export async function sendTransactionalHtmlEmail(input: {
  to: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.STRIPE_PURCHASE_EMAIL_FROM?.trim() || "UniPrep2Go <orders@uniprep2go.study>";
  if (!apiKey) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [input.to],
        subject: input.subject,
        html: input.html,
      }),
    });
    return res.ok;
  } catch (error) {
    console.error("[transactional-email] send failed", error);
    return false;
  }
}