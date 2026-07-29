# Gera Rápido

![Licença](https://img.shields.io/badge/licen%C3%A7a-propriet%C3%A1ria-red)
![Direitos](https://img.shields.io/badge/todos%20os%20direitos-reservados-critical)
![Autor](<https://img.shields.io/badge/autor-Lucas%20Lima%20(opZywl)-blue>)

> Mais de 200 ferramentas online gratuitas para gerar, validar, calcular, converter e formatar dados — rápidas, seguras e sem cadastro.

Reconstruído em **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS** e **Motion**.

Criado e mantido por **[Lucas Lima (opZywl)](https://lucas-lima.xyz)**.

> ## ⚠️ Código proprietário — não é open source
>
> **© 2026 Lucas Lima (opZywl). Todos os direitos reservados.**
>
> Este repositório é público **apenas para consulta, transparência e portfólio**. Estar visível no GitHub
> **não concede licença de uso**. Você **não pode** copiar, reutilizar, modificar, redistribuir, revender,
> republicar sob outra marca, treinar IA com este código, nem remover os créditos de autoria — nem em parte,
> nem trechos isolados.
>
> Termos completos em **[LICENSE](LICENSE)**. Violações estão sujeitas a responsabilização civil e criminal
> (Lei nº 9.610/1998, Lei nº 9.609/1998 e art. 184 do Código Penal) e a pedidos de remoção (DMCA takedown).
>
> Quer usar algo daqui? Fale comigo em **[lucas-lima.xyz](https://lucas-lima.xyz)** — autorização por escrito.

---

## Domínio

O site está no ar em **<https://gerarapido.com.br>**.

> ⚠️ **O domínio pode mudar.** Por isso ele não fica espalhado pelo código: mora em um único arquivo,
> [src/lib/site.ts](src/lib/site.ts). Para migrar de domínio basta alterar a constante `SITE_DOMAIN` — os
> metadados de SEO, a URL canônica, o Open Graph, o `robots.txt`, o sitemap e o e-mail de contato passam a
> apontar para o novo endereço automaticamente.

```ts
export const SITE_DOMAIN = "gerarapido.com.br";
```

---

## Autor

|                 |                                                                           |
| --------------- | ------------------------------------------------------------------------- |
| **Nome**        | Lucas Lima                                                                |
| **Handle**      | [@opZywl](https://github.com/opZywl)                                      |
| **Site**        | [lucas-lima.xyz](https://lucas-lima.xyz)                                  |
| **Organização** | [github.com/gerarapido](https://github.com/gerarapido)                    |
| **Repositório** | [gerarapido/gerarapido-web](https://github.com/gerarapido/gerarapido-web) |

Todo o projeto — arquitetura, catálogo de ferramentas, design e manutenção — é de autoria de Lucas Lima (opZywl).
Os dados de autoria ficam centralizados em [src/lib/author.ts](src/lib/author.ts) e são consumidos pelo rodapé,
pelos metadados de SEO e pelas páginas institucionais.

---

## Rodar o projeto

### Windows (recomendado)

Duplo clique — ou, no terminal:

```
start.cmd
```

O launcher faz tudo sozinho: valida o Node, instala dependências se necessário, sobe o servidor, espera o
healthcheck responder e abre o Chrome já na aplicação.

### Manual (qualquer sistema)

Requer **Node.js >= 20.9.0**.

```bash
npm install
npm run dev
```

A aplicação sobe em <http://localhost:3000>.

---

## Scripts

| Script                  | O que faz                                                   |
| ----------------------- | ----------------------------------------------------------- |
| `npm run dev`           | Servidor de desenvolvimento                                 |
| `npm run build`         | Build de produção                                           |
| `npm start`             | Serve o build de produção                                   |
| `npm test`              | Testes com Vitest                                           |
| `npm run test:watch`    | Testes em modo watch                                        |
| `npm run lint`          | ESLint (zero warnings tolerados)                            |
| `npm run typecheck`     | Checagem de tipos com `tsc --noEmit`                        |
| `npm run format`        | Formata com Prettier                                        |
| `npm run format:check`  | Verifica formatação                                         |
| `npm run audit:modules` | Audita a consistência dos módulos de ferramentas            |
| `npm run check`         | Pipeline completo: typecheck + lint + test + format + build |

---

## Estrutura

```
src/
├─ app/              rotas do App Router, metadados, manifest e robots
├─ components/       layout (header, footer, busca), páginas e UI compartilhada
├─ content/          catálogo de ferramentas e categorias
├─ lib/              autoria, conversores, documentos, ícones e utilitários
└─ modules/          implementação de cada ferramenta, agrupada por categoria
   ├─ calculadoras/
   ├─ contadores/
   ├─ conversores/
   ├─ ferramentas-pdf/
   ├─ formatadores/
   ├─ geradores/
   ├─ planilhas/
   ├─ utilidades/
   ├─ validadores/
   └─ shared/        blocos reaproveitados entre as ferramentas
scripts/             automações de manutenção do catálogo
tests/               suíte Vitest
public/              assets estáticos
```

---

## Categorias de ferramentas

- **Geradores** — CPF, CNPJ, QR Code, senha, PIX, currículo, contrato, recibo, holerite e mais
- **Validadores** — CPF, CNPJ, e-mail, IBAN, placa, RENAVAM, PIS/PASEP, regex, JSON, XML
- **Calculadoras** — trabalhistas, financeiras, de saúde, de obra e do dia a dia
- **Conversores** — unidades, moedas, cores, Base64, CSV/JSON, JSON/YAML, fuso horário
- **Contadores** — caracteres, palavras, linhas e dias
- **Formatadores** — JSON, HTML, SQL, Markdown e minificador CSS
- **Ferramentas PDF** — juntar, dividir, comprimir, proteger, converter e numerar
- **Utilidades** — imagens, cronômetro, sorteios, IP e foto 3x4
- **Planilhas** — modelos de controle financeiro em Excel

---

## Licença e uso

Software **proprietário** (`UNLICENSED`). Termos completos e vinculantes em **[LICENSE](LICENSE)**.
Aviso de autoria em [NOTICE](NOTICE).

### ❌ Você NÃO pode

- Copiar, baixar para reuso, espelhar, hospedar ou redistribuir o código — nem inteiro, nem em trechos
- Modificar, adaptar ou criar obras derivadas
- Usar qualquer parte (componentes, algoritmos, textos, layout) em projetos seus ou de terceiros
- Vender, licenciar, sublicenciar ou explorar comercialmente
- Republicar sob outro nome, marca ou domínio
- Remover, ocultar ou alterar os créditos de **Lucas Lima (opZywl)**
- Treinar modelos de IA ou montar datasets com este código
- Apresentar este trabalho como sendo de sua autoria

### ✅ Você pode

- Ler e estudar o código aqui no repositório
- Citar o projeto **com atribuição** a Lucas Lima (opZywl) e link para [lucas-lima.xyz](https://lucas-lima.xyz)
- Usar a aplicação publicada como usuário final

### Violação

Sujeita a responsabilização civil (perdas e danos, lucros cessantes, danos morais) e criminal (art. 184 do
Código Penal), além de remoção compulsória via **DMCA takedown** junto ao GitHub, hospedagens, registradores
de domínio e mecanismos de busca. Os créditos de autoria são direito moral **inalienável e irrenunciável**
(art. 24 da Lei nº 9.610/1998).

**Precisa de autorização?** [lucas-lima.xyz](https://lucas-lima.xyz) · [@opZywl](https://github.com/opZywl)

---

© 2026 **Lucas Lima (opZywl)** · [lucas-lima.xyz](https://lucas-lima.xyz). Todos os direitos reservados.
