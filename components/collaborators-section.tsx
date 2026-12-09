"use client"

import { useLanguage } from "@/components/language-provider"

// Reorder these entries to change their display order. Set each maxHeight in pixels.
const partners: {
  name: string
  logo: string
  href: string
  category: "Colaborador" | "Patrocinador"
  maxHeight: number
  circular?: boolean
}[] = [
  {
    name: "EIIIA — Universidad de León",
    logo: "/logos/colaboradores/eiiia-ule-ingenierias-blanco.png",
    href: "https://ingenierias.unileon.es/",
    category: "Colaborador",
    maxHeight: 120,
  },
  {
    name: "Universidad de León",
    logo: "/logos/colaboradores/universidad-de-leon-blanco.png",
    href: "https://www.unileon.es/",
    category: "Colaborador",
    maxHeight: 140,
  },
  {
    name: "ADS — Asociación de Desarrollo Software",
    logo: "/logos/colaboradores/ads.png",
    href: "https://www.linkedin.com/company/ads-ule/home/",
    category: "Colaborador",
    maxHeight: 120,
    circular: true,
  },
  {
    name: "Código Activo",
    logo: "/logos/colaboradores/cropped-CODIGO-ACTIVO2-COLOR.png",
    href: "https://www.codigoactivo.es/",
    category: "Colaborador",
    maxHeight: 80,
  },
]

const partnerGroups = [
  {
    id: "sponsors",
    heading: "PATROCINADORES",
    category: "Patrocinador",
    description: "Empresas y entidades que apoyan HackLE con financiación o recursos.",
    emptyMessage: "Aquí anunciaremos a quienes patrocinan HackLE.",
  },
  {
    id: "collaborators",
    heading: "COLABORADORES",
    category: "Colaborador",
    description: "Organizaciones que suman apoyo, servicios, espacios o experiencia.",
    emptyMessage: "Aquí anunciaremos a quienes colaboran con HackLE.",
  },
] as const

export function CollaboratorsSection() {
  const { t } = useLanguage()
  return (
    <section
      id="collaborators"
      className="relative scroll-mt-24 border-t border-border/30 py-32 pl-6 pr-6 md:pl-12 md:pr-12"
    >
      <div className="mb-16">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          {t("04 / Comunidad")}
        </span>
        <h2 className="mt-4 font-[var(--font-bebas)] text-5xl tracking-tight md:text-7xl">
          {t("ALIADOS DE HACKLE")}
        </h2>
        <p className="mt-5 max-w-2xl font-mono text-sm leading-relaxed text-muted-foreground">
          {t("Organizaciones que se suman a HackLE y hacen posible nuevas ideas.")}
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {partnerGroups.map((group) => {
          const groupPartners = partners.filter((partner) => partner.category === group.category)

          return (
            <section id={group.id} key={group.id} aria-labelledby={`${group.id}-heading`} className="scroll-mt-24 border-t border-border/40 pt-6">
              <div className="mb-5 flex items-baseline justify-between gap-4">
                <h3
                  id={`${group.id}-heading`}
                  className="font-[var(--font-bebas)] text-3xl tracking-wide md:text-4xl"
                >
                  {t(group.heading)}
                </h3>
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                  {String(groupPartners.length).padStart(2, "0")}
                </span>
              </div>
              <p className="mb-6 max-w-xl font-mono text-xs leading-relaxed text-muted-foreground">
                {t(group.description)}
              </p>

              {groupPartners.length > 0 ? (
                <div className="grid grid-cols-2 gap-4">
                  {groupPartners.map((partner) => (
                    <article
                      key={partner.name}
                      className="flex min-h-36 items-center justify-center bg-card/40 p-6"
                    >
                      {partner.href ? (
                        <a
                          href={partner.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={partner.name}
                          className="inline-flex max-w-full transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                        >
                          <img
                            src={partner.logo}
                            alt={partner.name}
                            className={`max-w-full object-contain ${partner.circular ? "box-border rounded-full border-[3px] border-white" : ""}`}
                            style={{ maxHeight: partner.maxHeight }}
                          />
                        </a>
                      ) : (
                        <img
                          src={partner.logo}
                          alt={partner.name}
                          className={`max-w-full object-contain ${partner.circular ? "box-border rounded-full border-[3px] border-white" : ""}`}
                          style={{ maxHeight: partner.maxHeight }}
                        />
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <div className="border-y border-border/30 py-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                    {t("Próximamente")}
                  </span>
                  <p className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
                    {t(group.emptyMessage)}
                  </p>
                </div>
              )}
            </section>
          )
        })}
      </div>
    </section>
  )
}
