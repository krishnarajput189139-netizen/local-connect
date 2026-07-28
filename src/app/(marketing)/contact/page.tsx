import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { ContactForm } from "@/components/marketing/contact-form";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Contact us" };

export default function ContactPage() {
  return (
    <div className="container py-14 sm:py-20">
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Get in touch</h1>
        <p className="mt-3 text-muted-foreground">
          Questions about an order, a seller account, or partnering with us? Send us a message and our team will
          get back to you within one business day.
        </p>
      </div>

      <div className="mt-10 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <ContactForm />
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-border p-5">
            <h3 className="font-semibold text-sm mb-4">Contact details</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0" /> {siteConfig.contact.email}
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0" /> {siteConfig.contact.phone}
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0" /> Bengaluru, India
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border p-5">
            <h3 className="font-semibold text-sm mb-2">Looking for order help?</h3>
            <p className="text-sm text-muted-foreground">
              For order tracking or delivery issues, sign in and visit your{" "}
              <a href="/customer/orders" className="text-primary hover:underline">orders page</a> for the fastest
              response.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
