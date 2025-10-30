import { ContactForm } from "@/components/contact-form"
import { MapEmbed } from "@/components/map-embed"
import { Phone, Mail, MessageCircle, Clock } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  return (
    <div className="space-y-8 py-8">
      <header className="mx-auto max-w-6xl px-4 animate-fade-up">
        <h1 className="text-balance text-3xl font-semibold md:text-4xl">Contact Us</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Reach out for orders, partnerships, or general enquiries. Our team responds promptly within business hours.
        </p>
        <img
          src="/modern-dairy-processing-equipment-stainless-steel.jpg"
          alt="Inside the dairy facility"
          className="mt-3 h-40 w-full rounded-md object-cover md:h-52"
        />
      </header>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 md:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-md border bg-card p-4">
            <h2 className="mb-2 font-semibold">Contact Details</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="size-4" /> <a href="tel:+911234567890">+91 12345 67890</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4" /> <a href="mailto:info@seemadairy.com">info@seemadairy.com</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="size-4" /> <Link href="https://wa.me/911234567890">WhatsApp Chat</Link>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-4" /> Mon–Sat: 6am–8pm
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
        <div>
          <MapEmbed />
        </div>
      </section>
    </div>
  )
}
