# Site — Secretarias Digitais

Site institucional e comercial da **Secretarias Digitais**, empresa de automação de
atendimento e agendamento para consultórios e clínicas. O objetivo do site é
transformar visitantes em conversas pelo WhatsApp.

Site estático (HTML, CSS e JavaScript puro), sem build, sem dependências e sem
framework. Pode ser publicado em qualquer hospedagem estática (GitHub Pages,
Netlify, Vercel, Hostinger, S3, etc.).

## Estrutura

```
site/
├── index.html                    página principal (todas as seções)
├── politica-de-privacidade.html  Política de Privacidade (LGPD)
├── termos-de-uso.html            Termos de Uso
├── favicon.svg                   ícone do site (símbolo da marca)
├── img/
│   ├── logo-simbolo.svg          símbolo para fundos claros
│   ├── logo-simbolo-claro.svg    símbolo para fundos escuros (rodapé)
│   └── hero-atendente.svg        ⚠️ placeholder — substitua por foto real
├── css/
│   └── style.css                 folha de estilo única (design system + seções)
└── js/
    ├── config.js                 ⚠️ dados de contato — EDITE ESTE ARQUIVO
    └── main.js                   menu, links de WhatsApp, animações, formulário
```

## Antes de publicar

Abra `js/config.js` e substitua os valores:

| Campo            | O que é                                                        |
| ---------------- | -------------------------------------------------------------- |
| `whatsapp`       | Número em formato internacional, só dígitos (ex.: `5511999999999`). **O valor atual é um placeholder.** |
| `mensagemPadrao` | Texto já preenchido na conversa ao clicar nos botões.           |
| `email`          | E-mail exibido no contato, no rodapé e nas páginas legais.      |
| `horario`        | Horário de atendimento humano.                                  |
| `local`          | Região atendida (deixe `""` para ocultar o bloco).              |

Todos os botões de WhatsApp da página (menu, hero, cards de contato, CTA final,
rodapé e botão flutuante) são montados a partir desse único número.

### Fotografia do topo

O topo da página foi desenhado para uma fotografia à direita (recepcionista ou
profissional de saúde, luz clara, fundo do consultório desfocado). Enquanto ela
não existe, o site usa um placeholder abstrato com o aviso "Imagem provisória".

Para trocar:

1. salve a foto como `img/hero-atendente.jpg` (recomendado: 1200×1400 px, vertical);
2. em `index.html`, mude o `src` de `img/hero-atendente.svg` para `img/hero-atendente.jpg`.

O enquadramento é controlado por `object-position` na regra `.hero__foto` do CSS —
ajuste se o rosto ficar fora de posição.

Além disso, revise:

- `<link rel="canonical">` e `og:*` no `<head>` do `index.html`, trocando pelo domínio real;
- a data de "Última atualização" nas páginas de Política de Privacidade e Termos de Uso;
- o foro/razão social nos Termos de Uso, se necessário, com apoio jurídico.

## Como rodar localmente

```bash
cd site
python3 -m http.server 8000
# abra http://localhost:8000
```

## Identidade visual

| Cor            | Hex       | Uso principal                          |
| -------------- | --------- | -------------------------------------- |
| Azul profundo  | `#16324F` | títulos, cabeçalho, rodapé, seção escura |
| Azul           | `#247BA0` | botão primário, ícones, links          |
| Verde          | `#4FAF8F` | WhatsApp, confirmações, destaques      |
| Gelo           | `#F5F8FA` | fundos de seção                        |
| Grafite        | `#24313D` | texto corrido                          |
| Branco         | `#FFFFFF` | fundo base e cards                     |

Tipografia: **Manrope** nos títulos e **Inter** nos textos (carregadas via Google Fonts,
com fallback para fontes do sistema).

### Marca

O símbolo (balão de conversa + calendário + selo de confirmação) é um SVG vetorial,
desenhado a partir da referência da marca, em duas versões: `img/logo-simbolo.svg`
para fundos claros e `img/logo-simbolo-claro.svg` para fundos escuros. Permanece
legível a partir de 32 px.

A assinatura é composta em Manrope 800, com **"Secretarias"** em azul profundo e
**"Digitais"** em azul — no rodapé, "Digitais" aparece em verde sobre o fundo escuro.
O mesmo par de cores estrutura o título do hero: "Atendimento inteligente." em azul
profundo e "Agenda organizada." em azul.

Os ícones seguem o padrão do manual: traço leve dentro de um selo circular gelo com
borda sutil.

## Seções da página principal

Início (hero) · Problema · Soluções · Como funciona · Benefícios · Princípio da
solução · Para quem é · Sobre · CTA final · Contato · Rodapé.

## Comportamento

- **Botão de WhatsApp permanente**: fixo no cabeçalho e flutuante após a rolagem.
- **Formulário de contato**: não depende de servidor — monta uma mensagem
  organizada com os dados preenchidos e abre a conversa no WhatsApp.
- **Menu mobile**: abre/fecha por botão, fecha com `Esc` ou ao clicar em um item.
- **Item de menu ativo**: destacado conforme a seção visível.
- **Animações de entrada**: desativadas automaticamente para quem usa
  `prefers-reduced-motion`.
- **Acessibilidade**: link "pular para o conteúdo", foco visível, HTML semântico,
  `aria-label` nos controles e ícones marcados como decorativos.

## Conteúdo

O site não utiliza números, estatísticas, quantidade de clientes, avaliações ou
resultados. Todas as afirmações descrevem o funcionamento do serviço, sem promessas
de desempenho. O exemplo de conversa no topo é identificado como ilustrativo.
