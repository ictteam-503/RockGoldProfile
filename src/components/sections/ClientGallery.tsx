import Image from "next/image";
import { clients, clientsIntro } from "@/data/clients";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ClientGallery() {
  return (
    <section id="clients" aria-labelledby="clients-heading" className="bg-paper py-20 sm:py-28">
      <div className="container-page">
        <SectionHeader
          id="clients-heading"
          number="05"
          label={clientsIntro.label}
          title={clientsIntro.headline}
        />
        <Reveal className="mt-14 sm:mt-20">
          <ul
            className="border-line grid grid-cols-2 border-t border-l sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
            aria-label="Client logos"
          >
            {clients.map((client) => (
              <li
                key={client.name}
                className="border-line group flex aspect-[3/2] items-center justify-center border-r border-b bg-white/40 p-5 transition-colors duration-300 hover:bg-white sm:p-6"
              >
                <Image
                  src={client.logo}
                  alt={client.name}
                  title={client.name}
                  width={client.width}
                  height={client.height}
                  sizes="(min-width: 1024px) 160px, (min-width: 640px) 25vw, 40vw"
                  className="h-auto max-h-14 w-auto max-w-full object-contain opacity-80 transition-opacity duration-300 group-hover:opacity-100 sm:max-h-16"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
