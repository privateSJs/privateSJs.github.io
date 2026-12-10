import { z } from "zod";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export const contactRequestSchema = z.object({
  email: z.email(),
  message: z.string().max(2000),
  // Honeypot: real people never see this field, bots fill it in.
  botcheck: z.string(),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;

const web3FormsResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
});

/**
 * Sends a contact request to my inbox through Web3Forms.
 *
 * The visitor leaves their own email, and Web3Forms forwards it to me. My address never
 * appears in the page or the bundle. The access key is fine to ship in the bundle: it only
 * says *which* inbox to deliver to, it doesn't reveal it. It comes from the
 * `VITE_WEB3FORMS_KEY` build variable (a GitHub secret in CI).
 *
 * Raises:
 *   Error: when the key is missing or Web3Forms rejects the request.
 */
export async function sendContactRequest(request: ContactRequest): Promise<void> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
  if (!accessKey) {
    throw new Error("VITE_WEB3FORMS_KEY is not set, so the contact form can't send anything.");
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      subject: "Portfolio – new contact request",
      from_name: "privatesjs.github.io",
      email: request.email,
      message: request.message || "(no message)",
      botcheck: request.botcheck,
    }),
  });

  const result = web3FormsResponseSchema.parse(await response.json());
  if (!response.ok || !result.success) {
    throw new Error(result.message ?? "Web3Forms rejected the request.");
  }
}
