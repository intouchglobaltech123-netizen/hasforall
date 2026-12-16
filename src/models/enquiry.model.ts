export type Enquiry = { name: string; email: string; phone: string; message: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry | "consent", string>>;

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export const EnquiryModel = {
  /** Safe to run in the browser and on the server. */
  validate(input: unknown): { enquiry: Enquiry; errors: EnquiryErrors } {
    const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
    const enquiry: Enquiry = {
      name: text(raw.name, 100),
      email: text(raw.email, 200),
      phone: text(raw.phone, 30),
      message: text(raw.message, 4000),
    };
    const errors: EnquiryErrors = {};
    if (!enquiry.name) errors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email))
      errors.email = "Enter an email address like name@example.com.";
    if (enquiry.phone && !/^[+\d][\d\s()-]{6,}$/.test(enquiry.phone))
      errors.phone = "Enter a phone number using digits, or leave this empty.";
    if (!enquiry.message) errors.message = "Write your question.";
    if (!raw.consent) errors.consent = "Tick the box so the academy can keep your details and reply.";
    return { enquiry, errors };
  },

  /** True when the server has somewhere to deliver enquiries. */
  canDeliver: () => Boolean(process.env.ENQUIRY_WEBHOOK_URL),

  async deliver(enquiry: Enquiry) {
    const url = process.env.ENQUIRY_WEBHOOK_URL;
    if (!url) return false;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...enquiry, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    return response.ok;
  },
};
