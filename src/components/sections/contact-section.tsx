import { MailIcon, WhatsappIcon } from "@/components/icons";
import { SocialLinks } from "@/components/social-links";
import { CONTACT, SITE, WHATSAPP_CHAT_URL } from "@/lib/site";

/** Section 7: contact details and social links. */
export function ContactSection() {
  return (
    <section id="contact" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <p className="devanagari text-2xl text-saffron-600">संपर्क</p>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl">Contact us</h2>
          <span aria-hidden className="mt-6 block h-1 w-16 rounded-full bg-marigold-400" />
          <p className="mt-6 max-w-xl text-lg text-ink-500">
            For sewa, darshan guidance, or anything else, write to us. WhatsApp
            is the quickest way to reach the foundation.
          </p>

          <dl className="mt-10 space-y-5">
            <Row label="Address" value={SITE.address} />
            <Row
              label="WhatsApp"
              value={CONTACT.whatsapp}
              href={CONTACT.whatsapp ? WHATSAPP_CHAT_URL : ""}
              icon={<WhatsappIcon className="size-5" />}
            />
            <Row
              label="Email"
              value={CONTACT.email}
              href={CONTACT.email ? `mailto:${CONTACT.email}` : ""}
              icon={<MailIcon className="size-5" />}
            />
            <div className="flex gap-4">
              <dt className="w-24 shrink-0 pt-0.5 text-sm font-semibold tracking-wide text-ink-300 uppercase">
                Phone
              </dt>
              <dd className="flex flex-col gap-1 text-lg text-ink-900">
                {CONTACT.phones.length === 0 ? (
                  <span className="text-ink-300">To be added</span>
                ) : (
                  CONTACT.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="text-forest-800 underline-offset-4 hover:underline"
                    >
                      {phone}
                    </a>
                  ))
                )}
              </dd>
            </div>
          </dl>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-[0.2em] text-marigold-600 uppercase">
            Follow the foundation
          </h3>
          <div className="mt-5">
            <SocialLinks variant="tile" />
          </div>
          <p className="mt-5 text-sm text-ink-300">
            Links appear here as soon as each account is set up.
          </p>
        </div>
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  href,
  icon,
}: {
  label: string;
  value: string;
  href?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <dt className="w-24 shrink-0 pt-0.5 text-sm font-semibold tracking-wide text-ink-300 uppercase">
        {label}
      </dt>
      <dd className="flex items-center gap-2 text-lg text-ink-900">
        {value ? (
          href ? (
            <a href={href} className="inline-flex items-center gap-2 text-forest-800 underline-offset-4 hover:underline">
              {icon}
              {value}
            </a>
          ) : (
            value
          )
        ) : (
          <span className="text-ink-300">To be added</span>
        )}
      </dd>
    </div>
  );
}
