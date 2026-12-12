import { Download } from 'lucide-react'
import { motion as Motion, useReducedMotion } from 'framer-motion'
import appImage from '../../../assets/images/apptelmig.png'
import appQrCode from '../../../assets/images/qr code.png'
import subscriberBackground from '../../../assets/banners/young-beautiful-girl-uses-laptop-cafe-surfing-internet.webp'
import SectionBackground from '../../../components/SectionBackground.jsx'
import Button from '../../../components/Button.jsx'
import { companyLinks } from '../../../data/companyLinks.js'

const supportLink = 'https://linktr.ee/telmig?fbclid=PAZnRzaAMrwv1leHRuA2FlbQIxMQABpxyIs7lEpZRpEg3KqJPFA75WwAXdXcSztIB8X4PXm6AEHGPNI39RbcAcupw0_aem_R0m1Afhe-5OIyswCt9-vow'

function SubscriberAppSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="relative isolate bg-white p-4" aria-labelledby="subscriber-app-title">
      <SectionBackground image={subscriberBackground} light />
      <div className="mx-auto grid max-w-[1120px] grid-cols-[0.9fr_1.2fr] items-center gap-16 max-[800px]:grid-cols-1 max-[800px]:gap-10">
        <div className="relative w-full max-[800px]:mx-auto max-[800px]:max-w-[420px]">
          <Motion.img
            src={appImage}
            alt="Pessoa acessando o aplicativo Sou Telmig no celular"
            width={1199}
            height={1312}
            loading="lazy"
            className="aspect-square w-full rounded-2xl object-cover object-center"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.55, ease: 'easeOut' }}
          />
          <div className="absolute bottom-4 left-4 z-10 flex w-[min(45%,190px)] flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center text-content-dark shadow-[0_12px_36px_rgba(0,0,0,0.28)]">
            <img className="aspect-square w-full rounded-lg object-contain" src={appQrCode} alt="QR Code para baixar o aplicativo Sou Telmig" />
            <span className="text-sm leading-tight font-bold">Baixe o App<br />Sou Telmig</span>
          </div>
        </div>

        <Motion.div
          className="max-[800px]:mx-auto max-[800px]:w-full max-[800px]:max-w-[540px]"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.15, ease: 'easeOut' }}
        >
          <h2 id="subscriber-app-title" className="text-[32px] leading-tight font-bold tracking-[-0.8px] text-content-dark max-[600px]:text-[28px]">
            <span className="text-[#009fc5]">Sou Telmig</span>
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-content-dark max-[600px]:text-base">
            Conectando você com o mundo, com praticidade e controle na palma da mão.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-content-dark max-[600px]:text-base">
            Tudo que você precisa para gerenciar sua conta. 2ª via de fatura, mudança de plano, suporte, financeiro e muito mais.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={supportLink} target="_blank" rel="noopener noreferrer">
              Falar com suporte
            </Button>
            <Button
              variant="outline"
              className="gap-1.5 border-content-dark! text-content-dark!"
              href={companyLinks.androidApp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download className="size-3.5" aria-hidden="true" />
              Baixar para Android
            </Button>
            <Button variant="outline" className="gap-1.5 border-content-dark! text-content-dark!" href={companyLinks.iosApp} target="_blank" rel="noopener noreferrer">
              <Download className="size-3.5" aria-hidden="true" />
              Baixar para Iphone
            </Button>
          </div>
        </Motion.div>
      </div>
    </section>
  )
}

export default SubscriberAppSection
