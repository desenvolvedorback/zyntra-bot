# ⚡ Zyntra Bot

Bot modular para WhatsApp desenvolvido em **Node.js** com **Baileys** e integrado à **Zyntra API**.  
Conta com arquitetura isolada por comandos, interface em tema escuro (`theme.box`), resolução unificada de mídia/canvas (`resolveMediaBuffer`) e **350+ comandos e aliases únicos**.

---

## ✨ Funcionalidades Principais

* **🤖 Inteligência Artificial (`AI`):** Chat e modelos avançados (`gpt`, `gemini`, `claude`, `deepseek`, `grok`, `copilot`, `geminipro`, `meta`, `mistral`, `perplexity`), utilitários de código/texto (`code`, `codeexplain`, `debug`, `correct`, `explain`, `summarize`, `translate`, `website`), geração de imagem (`imagine`, `anime`, `cartoon`, `ailogo`, `logosnow`) e voz (`tts`, `fish`).
* **🎬 Mídia & Downloads (`MEDIA`):** Busca e download de áudio e vídeo do YouTube (`play`, `playvideo`), TikTok (`tiktok`), Instagram (`instagram`), figurinhas animadas/estáticas (`attp`, `brat`, `ttp2`, `stickeraudio`) e figurinhas por categoria ou termo (`fig`, `meme`, `gato`, `emoji`, `reacao`, etc.).
* **🛠️ Ferramentas & Consultas (`TOOLS`):** Consultas públicas e veiculares (`cep`, `cnpj`, `ddd`, `banco`, `placa`, `fipe`, `sinistro`, `recall`, `feriados`, `taxas`, `uf`, `cidade`, `isbn`, `ncm`), criptografia e validadores (`base64`, `base32`, `hash`, `aes`, `cesar`, `jwt`, `validacpf`, `validacnpj`, `pixdecode`, `cidr`, `httpstatus`), utilitários (`clima`, `cripto`, `noticias`, `encurtar`, `senha`, `whois`, `qrcode`, `audiotxt`, `wiki`, `github`) e extras (`filme`, `serie`, `espn`, `nba`, `pokemon`, `mediafire`, `happymod`, etc.).
* **🎨 Diversão, Games & Canvas (`FUN`):** 69 estilos de logo (`naruto`, `glitch`, `neon`, `galaxy`, `avengers`, `wolf`, etc.), cards de jogos e ranking (`canvas`, `canvasgame`, `perfilff`, `gift`), `futebol` e `biblia`.
* **⚙️ Geral & Dono (`GENERAL` / `OWNER`):** Menu dinâmico com deduplicação automática e filtro por categoria (`!menu`, `!menu ai`), contador de comandos e detector de conflitos (`!comandos`), status da API (`!apistatus`), ping (`!ping`), catálogo genérico (`!api`) e configurações do dono (`!config`).

---

## 📁 Estrutura do Projeto

```text
zyntra-bot/
├── index.js                 # Ponto de entrada do bot
├── package.json
├── .env.example             # Modelo de variáveis de ambiente
├── storage/
│   └── database.json        # Banco de dados local
└── src/
    ├── api/                 # Cliente axios (x-api-key), erros e rotas
    ├── commands/
    │   ├── ai/              # Comandos de IA (texto, imagem, voz)
    │   ├── fun/             # Logos, Canvas, Games, Bíblia, Futebol
    │   ├── general/         # Menu, comandos, ping, status, catálogo API
    │   ├── media/           # YouTube, TikTok, Instagram, figurinhas
    │   ├── owner/           # Configurações administrativas
    │   └── tools/           # Consultas, ferramentas dev, scrapper e extras
    ├── config/              # Env e configurações do bot
    ├── connection/          # Sessão e conexão Baileys
    ├── database/            # Utilitários de persistência
    ├── handlers/            # Registro e despacho de comandos/eventos/mensagens
    ├── security/            # Licença e validação
    └── utils/               # Logger, tema visual e resolvedor de mídia
```

 ## 🚀 Como Instalar e Rodar:
    
   *Pré-requisitos:*
    Node.js 18+ instalado
    Git
    Uma chave válida da Zyntra API (x-api-key)

    Passo a passo:
    Clone o repositório:
    Bash git clone [https://github.com/desenvolvedorback/zyntra-bot.git](https://github.com/desenvolvedorback/zyntra-bot.git)
    
    cd zyntra-bot
    Instale as dependências:
    Bash npm install
    Configure as variáveis de ambiente:
    Copie o arquivo .env.example para .env e preencha sua chave da API e 
    configurações (prefixo, número do dono, etc.):Bashcp .env.example .env

## Inicie o bot:
    Bash npm start
    
    Escaneie o QR Code (ou use o código de pareamento) no terminal para conectar ao WhatsApp.💡
     Comandos Úteis:
     ComandoDescrição
     !menu Exibe todos os comandos únicos agrupados por categoria
     !menu <categoria>Filtra o menu (ai, fun, general, media, owner, tools)
     !comandos Mostra o total de módulos, aliases únicos e eventuais conflitos
     !ping Verifica a latência do bot
     !apistatus Consulta o status da Zyntra API
     !api Permite chamar rotas diretamente pelo bot

# 📄 Licença
 Este projeto está sob a licença presente no arquivo LICENSE.


***Powered by Zyntra API***