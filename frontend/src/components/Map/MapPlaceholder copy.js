"use client";

export default function MapPlaceholder({ fullScreen = false }) {
  return (
    <div className={
      fullScreen
        ? "h-full w-full overflow-hidden bg-[#BDE3EE]"
        : "sticky top-10 h-[calc(76vh-75px)] lg:h-[calc(86vh-75px)] xl:h-[calc(96vh-75px)] 2xl:h-[calc(98vh-75px)] mt-[-11vh] w-full overflow-hidden border border-gray-100 bg-[#BDE3EE] shadow-sm"
    }>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227822.60371356923!2d80.77770172924532!3d26.84859648495782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd991f32b16b%3A0x93ccba8909978be7!2sLucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1761996601640!5m2!1sen!2sin"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
}
