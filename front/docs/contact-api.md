# Integração do formulário de contato

O formulário envia `POST /contato` para a API Node em `../back`, com o payload:

```json
{
  "nome": "Nome do cliente",
  "telefone": "31999999999",
  "email": "cliente@example.com",
  "mensagem": "Mensagem do cliente"
}
```

Para desenvolvimento local, inicie o backend com `npm run dev` dentro de `back` e configure `VITE_API_URL=http://localhost:3000` no `.env.local` do frontend. Em produção, configure `VITE_API_URL` com a URL pública onde o backend foi publicado e gere novamente o build do frontend.

As credenciais SMTP ficam somente no ambiente do backend. Consulte `back/README.md` para a configuração de desenvolvimento e publicação. O destinatário padrão é `contato@telmig.com.br`.
