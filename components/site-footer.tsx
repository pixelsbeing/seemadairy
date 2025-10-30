import Link from "next/link"
import { Facebook, Instagram, Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <h3 className="mb-3 font-semibold">Seema Dairy Farm</h3>
          <p className="text-sm text-muted-foreground text-pretty">
            Providing fresh milk and quality cattle feed with integrity for over 25 years.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <Link
              aria-label="WhatsApp"
              href="https://wa.me/911234567890"
              className="text-foreground/70 hover:text-foreground"
            >
              <MessageCircle className="size-5" />
            </Link>
            <Link
              aria-label="Instagram"
              href="https://instagram.com"
              className="text-foreground/70 hover:text-foreground"
            >
              <Instagram className="size-5" />
            </Link>
            <Link
              aria-label="Facebook"
              href="https://facebook.com"
              className="text-foreground/70 hover:text-foreground"
            >
              <Facebook className="size-5" />
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/about" className="text-muted-foreground hover:text-foreground">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/products" className="text-muted-foreground hover:text-foreground">
                Products
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-muted-foreground hover:text-foreground">
                Services
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="text-muted-foreground hover:text-foreground">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold">Contact</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Phone className="size-4" /> <a href="tel:+911234567890">+91 12345 67890</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4" /> <a href="mailto:info@seemadairy.com">info@seemadairy.com</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4" /> Near Green Fields, Pune, MH
            </li>
            <li className="flex items-center gap-2">
              <Clock className="size-4" /> Mon–Sat: 6am–8pm
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold">Newsletter</h3>
          <p className="text-sm text-muted-foreground">Get updates on fresh batches and offers.</p>
          <form className="mt-3 flex items-center gap-2">
            <input
              type="email"
              required
              aria-label="Email address"
              placeholder="you@example.com"
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Seema Dairy Farm. All rights reserved.
      </div>
    </footer>
  )
}
