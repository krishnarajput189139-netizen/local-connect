import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { footerNav, siteConfig } from "@/config/site";
import { InstagramIcon, FacebookIcon, XIcon, LinkedInIcon } from "@/components/shared/social-icons";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          <div className="col-span-2 md:col-span-2 pr-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-600 to-secondary-600 text-white font-bold text-sm">
                LC
              </span>
              <span className="font-semibold text-lg">Local Connect</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              {siteConfig.description}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a href={siteConfig.links.instagram} aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
                <InstagramIcon className="h-4.5 w-4.5" />
              </a>
              <a href={siteConfig.links.facebook} aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
                <FacebookIcon className="h-4.5 w-4.5" />
              </a>
              <a href={siteConfig.links.twitter} aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors">
                <XIcon className="h-4.5 w-4.5" />
              </a>
              <a href={siteConfig.links.linkedin} aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
                <LinkedInIcon className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          <FooterColumn title="Marketplace" items={footerNav.marketplace} />
          <FooterColumn title="Sell on Local Connect" items={footerNav.sell} />
          <FooterColumn title="Support" items={footerNav.support} />
          <FooterColumn title="Company" items={footerNav.company} />
        </div>

        <div className="mt-14 rounded-2xl border border-border bg-background p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-semibold text-base">Get the best of local, weekly.</h3>
            <p className="text-sm text-muted-foreground mt-1">New artisans, seasonal picks, and neighbourhood stories.</p>
          </div>
          <form className="flex w-full sm:w-auto gap-2">
            <Input type="email" placeholder="you@email.com" className="sm:w-64" required />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>

        <div className="mt-10 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Local Connect. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> {siteConfig.contact.email}</span>
            <span className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> {siteConfig.contact.phone}</span>
            <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Bengaluru, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: { title: string; href: string }[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold mb-4">{title}</h4>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
