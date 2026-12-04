import type {
  CampaignTone,
  CompatibilityRule,
  MessageTemplate,
  Upgrade,
} from "../types/domain";
import { formatSek } from "./localMatcher";

/**
 * Brand Cloud AI Template Generator.
 *
 * PRIVACY CONTRACT:
 * Only receives public product/upgrade specifications, tone, and abstract placeholders
 * ({{customer_name}}, {{dealer_name}}, {{product_name}}, {{upgrade_link}}).
 * NEVER receives any customer names, emails, phone numbers, or order records.
 */

export interface TemplateGenerationInput {
  upgrade: Upgrade;
  rule: CompatibilityRule;
  priceSek: number;
  tone: CampaignTone;
  installNote: string;
}

export function buildAuditableLlmPayload(input: TemplateGenerationInput) {
  return {
    pii_included: false,
    upgrade_sku: input.upgrade.sku,
    upgrade_name: input.upgrade.name,
    price: formatSek(input.priceSek),
    compatible_skus: input.rule.eligibleProductSkus,
    required_configs: input.rule.requiredConfigTokens,
    install_minutes: input.upgrade.installationMinutes,
    install_note: input.installNote,
    brand_tone: input.tone,
    allowed_placeholders: [
      "{{customer_name}}",
      "{{dealer_name}}",
      "{{product_name}}",
      "{{product_sku}}",
      "{{config}}",
      "{{upgrade_price}}",
      "{{upgrade_link}}",
    ],
  };
}

export async function generateCampaignTemplate(
  input: TemplateGenerationInput
): Promise<MessageTemplate> {
  const { upgrade, priceSek, tone, installNote } = input;
  const priceLabel = formatSek(priceSek);

  // Optional live LLM endpoint if configured via Vite env (never required for MVP demo)
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY as string | undefined;
  const apiBase =
    (import.meta.env.VITE_OPENAI_BASE_URL as string | undefined) ||
    "https://api.openai.com/v1";

  if (apiKey) {
    try {
      const payload = buildAuditableLlmPayload(input);
      const res = await fetch(`${apiBase}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content:
                "You write restrained, high-craft hardware upgrade outreach templates for authorized dealers of a premium Scandinavian speaker company. Return strict JSON with keys: subject, body, smsBody. Use only the provided placeholders. Include a brief opt-out line.",
            },
            {
              role: "user",
              content: JSON.stringify(payload),
            },
          ],
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const parsed = JSON.parse(data.choices?.[0]?.message?.content ?? "{}");
        if (parsed.subject && parsed.body && parsed.smsBody) {
          return {
            subject: parsed.subject,
            body: parsed.body,
            smsBody: parsed.smsBody,
            generatedBy: "llm-api",
            tone,
            updatedAt: new Date().toISOString(),
          };
        }
      }
    } catch {
      // Fall back cleanly to deterministic studio-crafted template
    }
  }

  // Deterministic Scandinavian-minimalist templates (works 100% offline & zero-config)
  if (tone === "Audiophile Specialist") {
    return {
      subject: `Acoustic upgrade verified for your {{product_name}}: ${upgrade.name}`,
      body: `Hi {{customer_name}},

A quick technical note from {{dealer_name}} regarding your {{product_name}} ({{product_sku}}, {{config}}).

Speaker Company has released ${upgrade.name} (${priceLabel}) as a direct modular upgrade for your unit. ${upgrade.technicalSummary}

Installation: ${installNote} (${upgrade.installationMinutes} min).

Review full compatibility specs and reserve through our store link:
{{upgrade_link}}

Best regards,
{{dealer_name}}

---
Sent by {{dealer_name}} based on your previous purchase. Reply UNSUBSCRIBE to opt out.`,
      smsBody: `{{dealer_name}}: Verified acoustic upgrade for your {{product_name}} ({{config}}) — ${upgrade.name} at {{upgrade_price}}. ${upgrade.installationMinutes}-min install: {{upgrade_link}}`,
      generatedBy: "pre-generated",
      tone,
      updatedAt: new Date().toISOString(),
    };
  }

  if (tone === "Warm Concierge") {
    return {
      subject: `A simple way to elevate your {{product_name}} — {{dealer_name}}`,
      body: `Hello {{customer_name}},

We hope you are enjoying your {{product_name}} from {{dealer_name}}.

One of the best things about modular hardware is that you never need to replace the whole object to step up in performance. Your current setup ({{config}}) is directly compatible with ${upgrade.name} (${priceLabel}).

${upgrade.shortBenefit}

${installNote} If you'd like us to fit it for you in-store or ship it directly, just open your link below:
{{upgrade_link}}

Warmly,
The team at {{dealer_name}}

---
Sent by {{dealer_name}}. Reply UNSUBSCRIBE anytime to stop receiving hardware care updates.`,
      smsBody: `Hi {{customer_name}} — {{dealer_name}} here! Your {{product_name}} is eligible for the ${upgrade.name} upgrade ({{upgrade_price}}). Details & quick install guide: {{upgrade_link}}`,
      generatedBy: "pre-generated",
      tone,
      updatedAt: new Date().toISOString(),
    };
  }

  // Default: Scandinavian Minimalist
  return {
    subject: `Built to evolve: ${upgrade.name} for your {{product_name}}`,
    body: `Hi {{customer_name}},

Thank you for choosing {{product_name}} through {{dealer_name}}.

Because your unit ({{product_sku}} / {{config}}) was engineered for modular longevity, it supports a direct upgrade to ${upgrade.name} without replacing your hardware.

• Upgrade price: {{upgrade_price}}
• Install time: ${upgrade.installationMinutes} minutes (${installNote})
• Benefit: ${upgrade.shortBenefit}

View installation guide and order via {{dealer_name}}:
{{upgrade_link}}

Regards,
{{dealer_name}}

---
Sent by {{dealer_name}} regarding your prior hardware purchase. Reply UNSUBSCRIBE to opt out.`,
    smsBody: `{{dealer_name}}: ${upgrade.name} ({{upgrade_price}}) is a direct modular fit for your {{product_name}}. ${upgrade.installationMinutes}-min install: {{upgrade_link}}`,
    generatedBy: "pre-generated",
    tone,
    updatedAt: new Date().toISOString(),
  };
}
