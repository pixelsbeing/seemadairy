export function MapEmbed() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border">
        <iframe
          title="Seema Dairy Farm Location"
          aria-label="Map showing Seema Dairy Farm location"
          className="absolute inset-0 h-full w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.0000000000005!2d73.8567!3d18.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSeema%20Dairy%20Farm!5e0!3m2!1sen!2sin!4v1700000000000"
        />
      </div>
    </div>
  )
}
