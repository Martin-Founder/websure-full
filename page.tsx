import { Mail, Phone, FileText, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function Terms() {
  const sections = [
    {
      title: "📄 Obchodní podmínky",
      subtitle: "Pokyny pro naši spolupráci",
      content: [
        {
          heading: "Služby",
          text: "Websure.cz poskytuje komplexní marketingové služby včetně správy reklam (Meta, Google), social media managementu, tvorby webů a konzultací.",
        },
        {
          heading: "Objednávka",
          text: "Služby si objednáte e-mailem, telefonem nebo osobní/online dohodou. Vše řešíme individuálně pro vaše potřeby.",
        },
        {
          heading: "Platby",
          text: "Platby NEPROBÍHAJÍ přes web. Fakturace probíhá individuálně formou bankovního převodu. Cena je stanovena individuálně nebo dohodou.",
        },
        {
          heading: "Dodání",
          text: "Dodání služeb probíhá dle domluvy. Upozorňujeme, že u reklamních kampaní nejsou výsledky garantované.",
        },
        {
          heading: "Reklamace",
          text: "Případné reklamace je možné řešit e-mailem. Jsme otevřeni diskusi a hledáme nejlepší řešení.",
        },
        {
          heading: "Ukončení",
          text: "Spolupráci je možné ukončit dohodou nebo výpovědí. Výpovědní lhůta je 14–30 dní.",
        },
        {
          heading: "Odpovědnost",
          text: "Neneseme odpovědnost za nepřímé škody. Marketing a reklamní kampaně nejsou zaručeným výsledkem.",
        },
      ],
    },
    {
      title: "🔒 Zpracovatelé údajů",
      subtitle: "Kdo má přístup k vašim údajům",
      content: [
        {
          heading: "Třetí strany",
          items: [
            "Účetní služby",
            "Hosting webu",
            "E-mail služby (Gmail, Outlook)",
            "CRM & marketing nástroje",
            "Reklamní platformy (Google, Meta)",
          ],
        },
      ],
    },
  ]

  return (
    <main className="bg-[#030a14] min-h-screen relative overflow-hidden">
      {/* Background breathing effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vh] animate-breathing"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(10, 35, 80, 0.7) 0%, rgba(8, 28, 65, 0.5) 25%, rgba(5, 20, 50, 0.3) 50%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Back Button */}
        <div className="px-4 sm:px-6 lg:px-8 pt-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white/70 hover:text-white hover:border-white/40 hover:bg-white/10 font-bold text-sm tracking-wide transition-all duration-300"
          >
            <ArrowLeft size={16} />
            Zpět na web
          </Link>
        </div>

        {/* Header */}
        <div className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[0.95] mb-6">
              Obchodní <br />
              <span className="text-gradient">podmínky</span>
            </h1>
            <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
              Jasné a poctivé podmínky naší spolupráce. Bez překvapení, bez záhad.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 sm:px-6 lg:px-8 pb-32 max-w-4xl mx-auto">
          {sections.map((section, idx) => (
            <div key={idx} className="mb-16">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {section.title}
                </h2>
                <p className="text-white/40 text-lg">{section.subtitle}</p>
              </div>

              <div className="space-y-6">
                {section.content.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-white/20 hover:bg-white/10 transition-all duration-300"
                  >
                    <h3 className="text-white font-bold text-lg mb-2">
                      {item.heading}
                    </h3>
                    {item.text && (
                      <p className="text-white/60 leading-relaxed">
                        {item.text}
                      </p>
                    )}
                    {item.items && (
                      <ul className="space-y-2 mt-3">
                        {item.items.map((listItem, listIdx) => (
                          <li
                            key={listIdx}
                            className="text-white/60 flex items-start gap-3"
                          >
                            <span className="text-[#3b6fd4] mt-1.5">•</span>
                            {listItem}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Important Note */}
          <div className="mt-16 p-8 rounded-3xl border-2 border-[#3b6fd4]/40 bg-gradient-to-br from-[#0e2040]/40 to-[#0a1628]/20">
            <div className="flex gap-4">
              <FileText className="text-[#3b6fd4] flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Bez překvapení
                </h3>
                <p className="text-white/60 leading-relaxed">
                  Vše je formulováno jasně a poctivě. Pokud máte jakékoliv otázky
                  k našim podmínkám, neváhejte se nás zeptat. Rádi vám všechno
                  vysvětlíme.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 flex gap-4 justify-center">
            <a
              href="mailto:websure.cz@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3b6fd4] text-white font-bold text-sm tracking-wide hover:bg-[#2d4fa8] transition-all duration-200"
            >
              <Mail size={16} />
              Ptejte se
            </a>
            <a
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white font-bold text-sm tracking-wide hover:border-white/40 hover:bg-white/5 transition-all duration-200"
            >
              Zpět na web
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
