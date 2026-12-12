# API de contato Telmig

API Node.js/Express que recebe o formulário do site e envia os dados para `contato@telmig.com.br` por SMTP.

## Configuração local

1. Entre na pasta `back` e execute `npm install`.
2. Copie `.env.example` para `.env`.
3. Preencha `SMTP_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS` e `MAIL_FROM` com os dados da conta de envio autorizada pelo provedor. Para Gmail, use uma senha de app; não use a senha normal da conta.
4. Execute `npm run dev`.
5. Configure `VITE_API_URL=http://localhost:3000` no arquivo `.env.local` do frontend e reinicie o Vite.

O endpoint `POST /contato` aceita JSON com `nome`, `telefone`, `email` e `mensagem`. `GET /health` verifica se o processo está ativo. O destinatário padrão é `contato@telmig.com.br`.

## Produção

Publique esta pasta em um serviço que execute Node.js e configure as variáveis do `.env.example` no painel do serviço. Configure `FRONTEND_ORIGINS` com a origem pública do site e ajuste `VITE_API_URL` no frontend para a URL pública da API antes de gerar o build. Não envie o arquivo `.env` para o repositório nem exponha credenciais em variáveis `VITE_`.

O backend limita o endpoint de contato a cinco requisições por IP a cada quinze minutos, valida os campos recebidos e não informa sucesso ao site quando o SMTP não está configurado ou falha.
