import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { QuoteRequestDialog } from "@/components/site/quote-request-dialog";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Kontakt",
  description: `Kontaktoni ${company.name}: telefon, email, WhatsApp dhe adresa fizike.`,
};

export default function KontaktPage() {
  const mapsEmbed =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.765901647919!2d20.83312507685532!3d42.36443987119248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13539b1be312b4f9%3A0xaf5a3d50fcff5ec0!2sNTSH%20Beli!5e1!3m2!1sen!2s!4v1782313955852!5m2!1sen!2s";

  return (
    <section className="container-page grid gap-10 pt-10 md:pt-16 lg:grid-cols-[5fr_6fr] lg:gap-20">
      <div>
        <h1 className="font-heading text-4xl font-bold tracking-[-0.05em] sm:text-5xl lg:text-6xl">
          Na kontaktoni
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
          Dërgoni listën e materialeve ose kodin e produktit për të marrë një
          ofertë.
        </p>
        <div className="my-7 flex flex-wrap gap-3">
          <QuoteRequestDialog
            trigger={
              <Button className="h-12 px-5" variant="brand">
                Kërko ofertë
              </Button>
            }
          />
          <a
            href={buildWhatsAppLink("Përshëndetje! Dua të kërkoj një ofertë.")}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-12 gap-2 px-4",
            )}
          >
            <MessageCircle className="size-5 text-emerald-700" /> WhatsApp
          </a>
        </div>
        <div className="divide-y border-y">
          <ContactRow icon={Phone} label="Telefoni">
            <a href={`tel:${company.phone}`} className="hover:text-brand">
              {company.phone}
            </a>
          </ContactRow>
          <ContactRow icon={Mail} label="Email">
            <a href={`mailto:${company.email}`} className="hover:text-brand">
              {company.email}
            </a>
          </ContactRow>
          <ContactRow icon={Clock} label="Orari">
            {company.hours}
          </ContactRow>
        </div>
      </div>
      <div className="flex flex-col overflow-hidden rounded-2xl bg-[#f4f4f1]">
        <div className="relative flex-1 min-h-72">
          <iframe
            src={mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Harta — Ntsh Beli"
            className="absolute inset-0 h-full w-full"
            allowFullScreen
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <h2 className="font-heading text-xl font-bold">
              Ntsh Beli · Suharekë
            </h2>
            <p className="mt-1 text-slate-600">
              {company.address.street}, {company.address.country}
            </p>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=NTSH+Beli+Suhareke"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
          >
            <MapPin className="size-4" /> Hap në Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 py-5">
      <div className="size-10 rounded-full bg-[#f4f4f1] text-foreground flex items-center justify-center shrink-0">
        <Icon className="size-5" />
      </div>
      <div>
        <div className="text-sm text-slate-600 mb-1">{label}</div>
        <div className="font-medium">{children}</div>
      </div>
    </div>
  );
}
