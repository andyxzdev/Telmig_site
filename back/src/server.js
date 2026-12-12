import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import helmet from 'helmet'
import nodemailer from 'nodemailer'

const app = express()
const port = Number(process.env.PORT) || 3000
const host = process.env.HOST || '0.0.0.0'
const allowedOrigins = new Set(
  (process.env.FRONTEND_ORIGINS || 'https://www.telmiginternet.com.br,https://telmiginternet.com.br')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
)

app.disable('x-powered-by')
app.use(helmet())
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) return callback(null, true)
    return callback(new Error('Origem não permitida.'))
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}))
app.use(express.json({ limit: '20kb' }))

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Muitas tentativas. Aguarde alguns minutos e tente novamente.' },
})

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function smtpIsConfigured() {
  const smtpUser = process.env.MAIL_USER || process.env.SMTP_USER
  const smtpPass = process.env.MAIL_PASS || process.env.SMTP_PASS
  return Boolean(process.env.SMTP_HOST && smtpUser && smtpPass && process.env.MAIL_FROM)
}

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.post('/contato', contactLimiter, async (request, response) => {
  const nome = cleanText(request.body?.nome)
  const telefone = cleanText(request.body?.telefone).replace(/\D/g, '')
  const email = cleanText(request.body?.email)
  const mensagem = cleanText(request.body?.mensagem)

  if (!nome || nome.length > 120) {
    return response.status(400).json({ error: 'Informe um nome com até 120 caracteres.' })
  }
  if (!/^\d{10,11}$/.test(telefone)) {
    return response.status(400).json({ error: 'Informe um telefone com DDD e 10 ou 11 dígitos.' })
  }
  if (!isEmail(email) || email.length > 254) {
    return response.status(400).json({ error: 'Informe um endereço de e-mail válido.' })
  }
  if (!mensagem || mensagem.length > 5000) {
    return response.status(400).json({ error: 'Informe uma mensagem com até 5.000 caracteres.' })
  }
  if (!smtpIsConfigured()) {
    return response.status(503).json({ error: 'O envio de e-mail ainda não está configurado no servidor.' })
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.MAIL_PORT || process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.MAIL_USER || process.env.SMTP_USER,
      pass: process.env.MAIL_PASS || process.env.SMTP_PASS,
    },
  })

  try {
    await transporter.sendMail({
      from: `Formulário Telmig <${process.env.MAIL_FROM}>`,
      to: process.env.MAIL_TO || 'contato@telmig.com.br',
      replyTo: email,
      subject: `Novo contato pelo site - ${nome}`,
      text: [
        `Nome: ${nome}`,
        `Telefone: ${telefone}`,
        `E-mail: ${email}`,
        '',
        'Mensagem:',
        mensagem,
      ].join('\n'),
    })

    return response.status(202).json({ message: 'Mensagem enviada com sucesso.' })
  } catch (error) {
    console.error('Falha ao enviar mensagem de contato:', error.message)
    return response.status(502).json({ error: 'Não foi possível enviar a mensagem agora. Tente novamente mais tarde.' })
  }
})

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && 'body' in error) {
    return response.status(400).json({ error: 'O corpo da requisição deve conter JSON válido.' })
  }
  if (error.message === 'Origem não permitida.') {
    return response.status(403).json({ error: 'Origem não permitida.' })
  }
  console.error('Erro na API de contato:', error.message)
  return response.status(500).json({ error: 'Erro interno do servidor.' })
})

app.listen(port, host, () => {
  console.log(`API Telmig disponível em http://${host}:${port}`)
})
