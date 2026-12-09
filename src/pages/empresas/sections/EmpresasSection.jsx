import { ArrowDown, Network, Phone, RadioTower, Server, ShieldCheck } from 'lucide-react'
import { createElement } from 'react'
import businessBanner from '../../../assets/banners/banner-pagina-empresas.jpg'
import providersImage from '../../../assets/banners/hologram-projector-screen-with-cloud-system-technology.webp'
import internetBackground from '../../../assets/banners/medium-shot-smiley-woman-with-laptop.webp'
import networkBackground from '../../../assets/banners/mesh-home-network.svg'
import protectionBackground from '../../../assets/banners/image 34.webp'
import telephonyBackground from '../../../assets/banners/woman-with-phone-surfing-social-media.webp'
import providersBackground from '../../../assets/banners/hologram-projector-screen-with-cloud-system-technology.webp'
import solutionsBackground from '../../../assets/banners/business-people-using-internet.webp'
import proposalBackground from '../../../assets/banners/banner-elite-C9jALuP7.jpg'
import mobileImage from '../../../assets/images/facial-recognition-collage-concept.webp'
import networksImage from '../../../assets/images/redes.jpg'
import protectionImage from '../../../assets/images/prteção.jpg'
import telephonyImage from '../../../assets/images/telefonia.jpg'
import Button from '../../../components/Button.jsx'
import { companyLinks } from '../../../data/companyLinks.js'
import logo from '../../../assets/logo.webp'
import SectionBackground from '../../../components/SectionBackground.jsx'

const whatsappLink = (message) => `${companyLinks.whatsapp}?text=${encodeURIComponent(message)}`

const solutionGroups = [
  {
    id: 'internet-mobilidade',
    title: 'Internet e mobilidade',
    icon: RadioTower,
    image: mobileImage,
    background: internetBackground,
    imageAlt: 'Homem usando o celular',
    ctaLabel: 'Consultar disponibilidade',
    ctaMessage: 'Olá! Gostaria de consultar internet e mobilidade para minha empresa.',
    solutions: [
      { title: 'Banda larga corporativa', description: 'Fibra semidedicada para a rotina da empresa.' },
      { title: 'Link dedicado', description: 'Banda reservada e simétrica para operações críticas.' },
      { title: 'Móvel e 5G', description: 'Internet móvel para equipes e unidades remotas.' },
    ],
  },
  {
    id: 'rede-entre-unidades',
    title: 'Rede entre unidades',
    icon: Network,
    image: networksImage,
    background: networkBackground,
    imageAlt: 'Representação de uma rede digital com cadeados',
    ctaLabel: 'Conectar minhas unidades',
    ctaMessage: 'Olá! Gostaria de conectar unidades da minha empresa com a Telmig.',
    solutions: [
      { title: 'L2L', description: 'Conexão privada entre dois endereços.' },
      { title: 'MPLS', description: 'Rede privada para matriz e filiais.' },
      { title: 'SD-WAN', description: 'Gestão inteligente dos links de cada unidade.' },
    ],
  },
  {
    id: 'redes-locais-protecao',
    title: 'Redes locais e proteção',
    icon: ShieldCheck,
    image: protectionImage,
    background: protectionBackground,
    imageAlt: 'Globo com rede digital interconectada',
    ctaLabel: 'Proteger minha rede',
    ctaMessage: 'Olá! Gostaria de conhecer as soluções de redes locais e proteção para minha empresa.',
    solutions: [
      { title: 'Wi-Fi corporativo', description: 'Redes separadas para equipe e visitantes.' },
      { title: 'Firewall', description: 'Controle de tráfego e acesso aos sistemas.' },
      { title: 'Anti-DDoS', description: 'Mitigação de ataques que sobrecarregam o link.' },
      { title: 'Monitoramento remoto de imagens (CFTV)', description: 'Acompanhamento das câmeras de CFTV.' },
    ],
  },
  {
    id: 'telefonia-empresarial',
    title: 'Telefonia empresarial',
    icon: Phone,
    image: telephonyImage,
    background: telephonyBackground,
    imageAlt: 'Atendentes usando headset durante o trabalho',
    ctaLabel: 'Conhecer telefonia empresarial',
    ctaMessage: 'Olá! Gostaria de conhecer as soluções de telefonia empresarial da Telmig.',
    solutions: [
      { title: 'Voz ilimitada', description: 'Chamadas para os destinos previstos no plano.' },
      { title: 'PABX virtual', description: 'Ramais, filas e atendimento em nuvem.' },
    ],
  },
  {
    id: 'provedores',
    title: 'Infraestrutura para provedores',
    icon: Server,
    image: providersImage,
    background: providersBackground,
    imageAlt: 'Tela com símbolos de Wi-Fi e nuvem',
    ctaLabel: 'Falar sobre infraestrutura',
    ctaMessage: 'Olá! Gostaria de conversar sobre infraestrutura para provedores.',
    solutions: [
      { title: 'Fibra apagada', description: 'Enlaces ópticos para iluminar com equipamentos próprios.' },
      { title: 'Colocation', description: 'Espaço e energia para hospedar equipamentos.' },
      { title: 'Trânsito IP com BGP', description: 'Conectividade para redes com sistema autônomo próprio.' },
    ],
  },
]

function EmpresasSection() {
  return (
    <>
      <header className="relative z-10 border-b border-white/10 bg-background/95 px-6 py-4">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 max-[700px]:flex-wrap">
          <a href="/" aria-label="Telmig - início" className="flex items-center gap-3 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-title">
            <img src={logo} alt="Telmig" width={1100} height={600} className="h-10 w-[120px] object-cover" />
            <span className="border-l border-white/25 pl-3 text-sm font-semibold text-white">Empresas</span>
          </a>
          <nav aria-label="Navegação da página Empresas" className="flex items-center gap-7 max-[700px]:order-3 max-[700px]:w-full max-[700px]:justify-center max-[700px]:gap-5">
            <a href="/" className="text-sm text-white/80 no-underline transition-colors hover:text-title focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-title">Início</a>
            <a href="#solucoes" className="text-sm text-white/80 no-underline transition-colors hover:text-title focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-title">Soluções</a>
            <a href="#provedores" className="text-sm text-white/80 no-underline transition-colors hover:text-title focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-title">Para provedores</a>
          </nav>
          <Button className="max-[450px]:min-w-0 max-[450px]:px-3 max-[450px]:text-xs" href={whatsappLink('Olá! Gostaria de consultar a cobertura para minha empresa.')} target="_blank" rel="noopener noreferrer">
            Consultar cobertura
          </Button>
        </div>
      </header>

      <section aria-labelledby="empresas-title" className="relative isolate overflow-hidden border-b border-white/10">
        <img src={businessBanner} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-65" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/75 via-background/65 to-background/30" aria-hidden="true" />
        <div className="mx-auto grid min-h-[560px] max-w-[1280px] items-center gap-10 px-6 py-24 md:grid-cols-1 md:px-10 lg:min-h-[640px]">
          <div className="max-w-[680px]">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-title">Conectividade empresarial</p>
            <h1 id="empresas-title" className="m-0 text-[clamp(38px,5.2vw,68px)] leading-[1.08] tracking-[-2px] text-white">
              Da internet da loja à rede que conecta suas filiais.
            </h1>
            <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-white/80 md:text-xl">
              Conectividade para empresas em Belo Horizonte e região.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button className="min-h-[46px] px-6 text-base" href={whatsappLink('Olá! Gostaria de falar com um consultor Telmig sobre soluções para empresas.')} target="_blank" rel="noopener noreferrer">
                Falar com um consultor
              </Button>
              <a href="#solucoes" className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 no-underline transition-colors hover:text-title focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-title">
                Conheça as soluções <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="solucoes" aria-labelledby="solutions-title" className="relative isolate scroll-mt-8 py-20 md:py-28">
        <SectionBackground image={solutionsBackground} />
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="mx-auto mb-12 max-w-[720px]">
            <p className="mb-3 text-center text-sm font-bold uppercase tracking-[0.18em] text-title">Telmig para empresas</p>
            <h2 id="solutions-title" className="m-0 text-center text-[clamp(32px,4vw,48px)] leading-tight text-white">Soluções para sua empresa</h2>
          </div>

        </div>

        <div className="grid gap-0">
            {solutionGroups.map(({ id, title, icon: Icon, image, imageAlt, background, solutions, ctaLabel, ctaMessage }, index) => {
              const imageOnRight = index % 2 === 1
              const lightSection = ['redes-locais-protecao', 'telefonia-empresarial', 'provedores'].includes(id)
              return (
                <section
                  key={id}
                  id={id}
                  aria-labelledby={`${id}-title`}
                  className={`relative isolate scroll-mt-8 py-12 md:py-16 ${lightSection ? 'border-0 bg-white text-[#111827]' : 'border-b border-white/10 bg-background text-white'} ${index === solutionGroups.length - 1 ? 'border-0' : ''}`}
                >
                  <SectionBackground image={background} light={lightSection} />
                  <div className={`mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 px-6 md:gap-16 md:px-10 ${imageOnRight ? 'md:grid-cols-[1.2fr_0.9fr]' : 'md:grid-cols-[0.9fr_1.2fr]'}`}>
                  <img src={image} alt={imageAlt} className={`aspect-square w-full rounded-2xl object-cover object-center max-[800px]:mx-auto max-[800px]:max-w-[420px] ${imageOnRight ? 'md:col-start-2 md:row-start-1' : ''}`} loading="lazy" />
                  <div className={`max-[800px]:mx-auto max-[800px]:w-full max-[800px]:max-w-[540px] ${imageOnRight ? 'md:col-start-1 md:row-start-1' : ''}`}>
                  <span className={`mb-3 block ${lightSection ? 'text-[#111827]' : 'text-title'}`} aria-hidden="true">
                    {createElement(Icon, { className: 'size-8' })}
                  </span>
                  <h3 id={`${id}-title`} className={`m-0 text-[clamp(26px,3vw,36px)] leading-tight ${lightSection ? 'text-[#111827]' : 'text-white'}`}>{title}</h3>
                  <ul className={`mt-5 list-[square] space-y-3 pl-6 text-base leading-relaxed md:text-lg ${lightSection ? 'text-[#374151]' : 'text-white/75'}`}>
                    {solutions.map(({ title: solutionTitle, description }) => (
                      <li key={solutionTitle}>
                        <span className={`font-semibold ${lightSection ? 'text-[#111827]' : 'text-white'}`}>{solutionTitle}</span>
                        <span>: {description}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="mt-7 min-h-[42px] px-5" href={whatsappLink(ctaMessage)} target="_blank" rel="noopener noreferrer">
                    {ctaLabel}
                  </Button>
                  </div>
                  </div>
                </section>
              )
            })}
        </div>
      </section>

      <section aria-labelledby="proposal-title" className="relative isolate border-y border-white/10 bg-[#0c1319] px-6 py-16 md:px-10 md:py-20">
        <SectionBackground image={proposalBackground} fullBleed />
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-title">Vamos conversar?</p>
            <h2 id="proposal-title" className="m-0 text-[clamp(30px,4vw,46px)] leading-tight text-white">Vamos avaliar o seu endereço?</h2>
          </div>
          <Button className="min-h-[46px] px-6 text-base" href={whatsappLink('Olá! Gostaria de solicitar uma proposta de soluções Telmig para minha empresa.')} target="_blank" rel="noopener noreferrer">
            Solicitar proposta
          </Button>
        </div>
      </section>
    </>
  )
}

export default EmpresasSection
