<h1 align="center">ᚹ Vikings Barber Shop</h1>

<p align="center">
  Site de uma barbearia temática nórdica, com agendamento online e painel para o barbeiro gerenciar preços, promoções e conteúdo.
</p>

<p align="center">
  <img alt="Java 17" src="https://img.shields.io/badge/Java-17-orange?logo=openjdk&logoColor=white">
  <img alt="Spring Boot 3.5" src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?logo=springboot&logoColor=white">
  <img alt="SQLite" src="https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white">
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white">
  <img alt="Swagger" src="https://img.shields.io/badge/Swagger-OpenAPI-85EA2D?logo=swagger&logoColor=black">
  <img alt="IntelliJ IDEA" src="https://img.shields.io/badge/IntelliJ%20IDEA-000000?logo=intellijidea&logoColor=white">
</p>

---

## Sobre o projeto

A **Vikings Barber Shop** é a evolução do **Corte Nobre**, uma landing page estática que eu tinha feito em HTML, CSS e Bootstrap. Nesta versão, o conteúdo deixou de ser fixo no HTML e passou a vir de uma **API REST em Spring Boot** com banco **SQLite**. Ganhou também um **painel de administrador**, em que o próprio barbeiro altera preços, cria pacotes promocionais, edita os textos do site e acompanha os agendamentos.

O visual se inspira em livros de RPG nórdico: runas do Futhark Antigo, nomes dos nove reinos em letra gótica e a Yggdrasil, a árvore da vida, como fundo do site.

> **Projeto de portfólio.** Nome da barbearia, endereço, telefone, WhatsApp e depoimentos são fictícios.

<p align="center"><strong><a href="https://vikings-barber-sooty.vercel.app">🔗 Ver demo online</a></strong> · <a href="https://vikings-barber-sooty.vercel.app/admin">painel do barbeiro</a> (usuário <code>barbeiro</code>, senha <code>vikings123</code>)</p>

> A demo online roda em **modo demonstração**: o agendamento e o painel são simulados no navegador, sem gravar nada. Para a experiência completa (API Spring Boot, banco SQLite e Swagger), rode o projeto localmente.

## Sumário

- [Telas](#telas)
- [Funcionalidades](#funcionalidades)
- [Arquitetura](#arquitetura)
- [Tecnologias](#tecnologias)
- [Sobre o IntelliJ IDEA](#-sobre-o-intellij-idea)
- [Como executar](#como-executar)
- [Documentação da API (Swagger)](#documentação-da-api-swagger)
- [Regras de negócio](#regras-de-negócio)
- [Decisões técnicas](#decisões-técnicas)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Próximos passos](#próximos-passos)
- [Créditos](#créditos)
- [Autor](#autor)

## Telas

### Topo do site em ação

https://github.com/user-attachments/assets/e97e4e48-d4b1-4961-bd77-6bfbd7fb8c39



▶️ [Assistir ao vídeo do topo](VikingsBarberShop/docs/topo.mp4) (o arquivo fica em `VikingsBarberShop/docs/topo.mp4`)


<p align="center">
  <img src="VikingsBarberShop/docs/img/01-hero.png" alt="Topo do site" width="900">
</p>

| Pacotes promocionais | Agendamento com horários ocupados |
| --- | --- |
| ![Pacotes](VikingsBarberShop/docs/img/02-pacotes.png) | ![Agendamento](VikingsBarberShop/docs/img/03-agendamento.png) |

| Painel: agendamentos | Painel: pacotes promocionais |
| --- | --- |
| ![Painel de agendamentos](VikingsBarberShop/docs/img/04-painel-agendamentos.png) | ![Painel de pacotes](VikingsBarberShop/docs/img/05-painel-pacotes.png) |

<p align="center">
  <img src="VikingsBarberShop/docs/img/06-mobile-hero.png" alt="Topo no celular" width="260">
  &nbsp;&nbsp;
  <img src="VikingsBarberShop/docs/img/07-mobile-servicos.png" alt="Serviços no celular" width="260">
</p>

## Funcionalidades

### Site

- **Topo com parallax:** ao rolar, o vídeo sobe mais devagar que a página, escurece e dá lugar à Yggdrasil.
- **Runas que formam palavras:** o título do topo volta a ser runas durante a rolagem, e no centro as runas formam o nome da barbearia.
- **Letter Fade-in com runas:** em todo o site, cada letra surge como uma runa neon e se transforma na letra correspondente. A transliteração para o Futhark Antigo é feita em `lib/runas.ts`.
- **Runas neon azuis** sobem pelas laterais enquanto a página rola; quanto mais rápido, mais brilham.
- **Yggdrasil fixa no fundo** do fim do topo até o rodapé.
- **Seções temáticas:** cada seção leva o nome de um reino nórdico (Midgard, Asgard, Valhalla, Jötunheim...) e algumas têm palavras gigantes na vertical com textura gasta.
- **Serviços e pacotes vindos da API:** quadro de preços e promoções com preço original riscado, economia em reais e porcentagem de desconto.
- **Agendamento online:** mostra só os horários livres do dia escolhido, bloqueia domingos e segundas e grava o pedido no banco.
- Os botões "Agendar" dos serviços e pacotes já deixam a opção escolhida no formulário.
- Ícones do Font Awesome, máscara de telefone, botão flutuante de WhatsApp e layout responsivo.
- **Acessibilidade:** respeita a opção de movimento reduzido do sistema, e leitores de tela recebem o texto completo, sem as letras soltas da animação.

### Painel do barbeiro (`/admin`)

| Aba | O que o barbeiro faz |
| --- | --- |
| **Agendamentos** | Vê os pedidos, filtra por próximos e pendentes, muda a situação (aguardando, confirmado, atendido, cancelado) e responde o cliente no WhatsApp com um clique. |
| **Serviços e preços** | Altera preço, duração, descrição e ordem; cria, desativa ou exclui serviços; marca o "mais pedido". |
| **Pacotes promocionais** | Monta combos escolhendo os serviços e vê na hora quanto o cliente economiza. Datas de início e fim são opcionais: a promoção sai do site sozinha quando acaba. |
| **Informações do site** | Edita nome, textos do topo e da seção "sobre", vídeo e imagem de capa, endereço, telefone, WhatsApp, e-mail, redes sociais e horários. |

## Arquitetura

```mermaid
flowchart LR
    Cliente([Cliente]) -->|navega e agenda| Site[Site público<br/>Next.js :3000]
    Barbeiro([Barbeiro]) -->|login| Painel[Painel /admin<br/>Next.js :3000]
    Site -->|REST /api| API[API Spring Boot<br/>:8080]
    Painel -->|REST /api/admin<br/>Bearer token| API
    API -->|JPA / Hibernate| DB[(SQLite<br/>vikings.db)]
```

O backend segue camadas: **controller → service → repository → model**. Os DTOs são `record`s com Bean Validation, e um `@RestControllerAdvice` padroniza os erros como `{ mensagem, campos }`, para o front mostrar a mensagem ao lado de cada campo.

## Tecnologias

| Camada | Tecnologias |
| --- | --- |
| Backend | Java 17, Spring Boot 3.5 (Web, Data JPA, Validation), Maven |
| Banco de dados | SQLite, com o dialeto da comunidade Hibernate |
| Documentação | Swagger / OpenAPI (springdoc-openapi) |
| Frontend | React 19, Next.js 16 (App Router), TypeScript |
| Interface | CSS próprio, Font Awesome 7, Google Fonts (Cinzel, Archivo, UnifrakturMaguntia, Anton, Noto Sans Runic) |
| IDE | IntelliJ IDEA |

## 💡 Sobre o IntelliJ IDEA

O **IntelliJ IDEA é uma novidade para mim**: este é o primeiro projeto que monto do zero nele. Escolhi a IDE porque ela é muito usada com Java e Spring Boot: importa o Maven sozinha, entende as anotações do Spring e roda a aplicação com um clique.

O que aprendi para rodar o backend nele:

1. **File → Open** e escolha a pasta do projeto. Se o Maven não for reconhecido, clique com o botão direito em `backend/pom.xml` e escolha **Add as Maven Project**.
2. Na primeira vez, aceite **Trust Project** e espere o download das dependências (barra de progresso no canto inferior direito).
3. Se ele pedir um JDK, vá em **File → Project Structure → SDK** e escolha ou baixe um JDK 17 ou mais novo.
4. Abra `VikingsBarberApplication.java` e clique no **▶ verde** ao lado do `main`.
5. Quando aparecer `Started VikingsBarberApplication` no console, a API está no ar.

Atalhos que ajudaram:

| Atalho (Windows/Linux) | Mac | Para quê |
| --- | --- | --- |
| `Shift` `Shift` | `⇧` `⇧` | Procurar qualquer arquivo, classe ou ação |
| `Ctrl + Alt + L` | `⌘ + ⌥ + L` | Formatar o código |
| `Alt + Enter` | `⌥ + Enter` | Sugestões rápidas, como importar uma classe |
| `Ctrl + K` | `⌘ + K` | Fazer commit |
| `Ctrl + Shift + K` | `⌘ + ⇧ + K` | Enviar (push) para o GitHub |

Também aprendi a publicar o projeto no GitHub pelo próprio IntelliJ, em **Git → GitHub → Share Project on GitHub**.

## Como executar

### Pré-requisitos

- JDK 17 ou mais novo
- Node.js 20 ou mais novo
- IntelliJ IDEA (a versão Community é gratuita) ou Maven instalado

### 1. Clonar o repositório

```bash
git clone https://github.com/SEU-USUARIO/vikings-barber-shop.git
cd vikings-barber-shop
```

### 2. Backend

Rode pelo IntelliJ, como na seção [Sobre o IntelliJ IDEA](#-sobre-o-intellij-idea), ou pelo terminal:

```bash
cd backend
mvn spring-boot:run
```

A API sobe em `http://localhost:8080`. Na primeira execução, o arquivo `backend/data/vikings.db` é criado com serviços e pacotes de exemplo.

### 3. Frontend

Em outro terminal:

```bash
cd frontend
npm install
cp .env.local.example .env.local   # no Windows: copy .env.local.example .env.local
npm run dev
```

| Endereço | O que é |
| --- | --- |
| http://localhost:3000 | Site |
| http://localhost:3000/admin | Painel do barbeiro |
| http://localhost:8080/swagger-ui.html | Documentação da API |

Se a API estiver desligada, o site abre com conteúdo de exemplo e mostra um aviso.

### Modo demonstração (sem backend)

Com `NEXT_PUBLIC_DEMO_MODE=true` no `.env.local`, o front funciona sozinho: as rotas da API são simuladas no navegador (`frontend/lib/demo.ts`), com as mesmas regras do Spring Boot (horários por dia, terça a sábado, conflito de horário e login do painel). Os dados ficam no `localStorage` de quem está testando, então o que se altera no painel aparece no site daquele navegador. Nada é enviado. É o modo usado na demo online.

### Deploy da demo na Vercel

1. Em [vercel.com/new](https://vercel.com/new), importe este repositório.
2. Em **Root Directory**, escolha `VikingsBarberShop/frontend` (o framework Next.js é detectado sozinho).
3. Em **Environment Variables**, adicione `NEXT_PUBLIC_DEMO_MODE` = `true`.
4. Clique em **Deploy**. A demo atual está em https://vikings-barber-sooty.vercel.app.

### 4. Acesso ao painel

| Usuário | Senha |
| --- | --- |
| `barbeiro` | `vikings123` |

Essas são credenciais de demonstração. Para trocar, defina as variáveis de ambiente `ADMIN_USER` e `ADMIN_PASSWORD` antes de rodar a API.

### 5. Vídeo do topo

O vídeo do topo já vem no projeto, em `frontend/public/videos/hero.mp4` (MP4/H.264, sem áudio). A pasta `public` é a única que o Next.js entrega ao navegador, por isso o site usa esta cópia. A de `docs/topo.mp4` serve só para a demonstração neste README.

Para trocar, substitua o arquivo mantendo o mesmo nome, ou cole outro endereço no painel em **Informações do site → Vídeo do topo**. Use MP4 com H.264: outros formatos, como MKV, não tocam em todos os navegadores.

### Variáveis de ambiente

| Variável | Onde | Padrão | Para quê |
| --- | --- | --- | --- |
| `ADMIN_USER` | backend | `barbeiro` | Usuário do painel |
| `ADMIN_PASSWORD` | backend | `vikings123` | Senha do painel |
| `CORS_ORIGINS` | backend | `http://localhost:3000` | Endereços do front liberados (separados por vírgula) |
| `NEXT_PUBLIC_API_URL` | frontend | `http://localhost:8080` | Endereço da API |
| `NEXT_PUBLIC_DEMO_MODE` | frontend | `false` | `true` = roda sem backend, com agendamento e painel simulados no navegador |

## Documentação da API (Swagger)

Com a API rodando, abra **http://localhost:8080/swagger-ui.html** para ver e testar todas as rotas pelo navegador.

Para testar as rotas do painel:

1. Em **Login → POST /api/auth/login**, clique em **Try it out** e envie:
   ```json
   { "usuario": "barbeiro", "senha": "vikings123" }
   ```
2. Copie o valor de `token` da resposta.
3. Clique em **Authorize** (o cadeado no topo), cole o token e confirme.

### Rotas

| Método | Rota | Acesso | Uso |
| --- | --- | --- | --- |
| GET | `/api/site` | público | Informações do site |
| GET | `/api/servicos` | público | Serviços ativos |
| GET | `/api/pacotes` | público | Pacotes em vigor |
| GET | `/api/agendamentos/horarios?data=AAAA-MM-DD` | público | Horários livres do dia |
| POST | `/api/agendamentos` | público | Novo pedido de horário |
| POST | `/api/auth/login` | público | Login do barbeiro (devolve o token) |
| POST | `/api/auth/logout` | token | Encerra a sessão |
| PUT | `/api/admin/site` | token | Editar informações do site |
| GET, POST | `/api/admin/servicos` | token | Listar e criar serviços |
| PUT, DELETE | `/api/admin/servicos/{id}` | token | Editar e excluir um serviço |
| GET, POST | `/api/admin/pacotes` | token | Listar e criar pacotes |
| PUT, DELETE | `/api/admin/pacotes/{id}` | token | Editar e excluir um pacote |
| GET | `/api/admin/agendamentos` | token | Listar pedidos |
| PATCH | `/api/admin/agendamentos/{id}/status` | token | Mudar a situação do pedido |

As rotas com token exigem o cabeçalho `Authorization: Bearer <token>`.

## Regras de negócio

- A barbearia abre de **terça a sábado**. O sábado tem menos horários, porque fecha às 17h.
- Um horário ocupado não pode ser reservado de novo, a menos que o pedido anterior seja cancelado.
- Horários de hoje que já passaram não aparecem como disponíveis.
- O preço de um pacote precisa ser **menor que a soma** dos serviços que ele inclui.
- Serviços e pacotes que já têm agendamentos **não podem ser excluídos**, só desativados, para não perder o histórico.
- O agendamento guarda o nome e o valor do serviço **no momento do pedido**. Mudar o preço depois não altera pedidos antigos.

## Decisões técnicas

- **Tabelas criadas pelo `schema.sql`**, com `ddl-auto=none`. O Hibernate tem limitações para alterar tabelas no SQLite, então o script com `CREATE TABLE IF NOT EXISTS` deixa o banco previsível.
- **Datas salvas como texto ISO** (`2026-11-24`), com `AttributeConverter`s. O SQLite não tem tipo de data, e texto no formato ISO pode ser ordenado e comparado diretamente.
- **Uma conexão no pool** (`maximum-pool-size=1`). O SQLite aceita um escritor por vez, e isso evita o erro `database is locked`.
- **Login simples com token em memória:** um único usuário, token aleatório de 32 bytes com validade de 8 horas e comparação de senha em tempo constante. É suficiente para um painel de uma pessoa só. A evolução natural é o Spring Security, listado em [Próximos passos](#próximos-passos).
- **Renderização no servidor sem cache** (`force-dynamic`): o que o barbeiro salva no painel aparece no próximo acesso ao site.
- **Animações dirigidas por variáveis CSS:** o JavaScript só calcula o progresso da rolagem e grava em `--p`; o CSS faz o resto. Isso mantém o código simples e a rolagem fluida.

## Estrutura de pastas

```text
vikings-barber-shop/
├── docs/                              vídeo (topo.mp4) e capturas de tela do README
├── backend/                           API Spring Boot
│   ├── pom.xml
│   ├── data/                          banco SQLite (criado ao rodar, fora do Git)
│   └── src/main/
│       ├── java/br/com/vikings/barbershop/
│       │   ├── config/                CORS, Swagger e dados iniciais
│       │   ├── controller/            rotas públicas, login e painel
│       │   ├── dto/                   records de entrada e saída
│       │   ├── exception/             erros e respostas padronizadas
│       │   ├── model/                 entidades JPA e conversores de data
│       │   ├── repository/            Spring Data JPA
│       │   ├── security/              login e token do painel
│       │   └── service/               regras de negócio
│       └── resources/
│           ├── application.properties
│           └── schema.sql             criação das tabelas
└── frontend/                          Next.js
    ├── app/
    │   ├── page.tsx                   site público
    │   ├── globals.css                tema e animações
    │   └── admin/                     painel do barbeiro
    ├── components/
    │   ├── HeroYggdrasil.tsx          vídeo com parallax e runas do topo
    │   ├── FundoYggdrasil.tsx         árvore fixa no fundo
    │   ├── RunasNeon.tsx              runas neon que sobem ao rolar
    │   ├── LetterFade.tsx             letras que surgem de runas
    │   ├── Reino.tsx                  cabeçalho de seção com o nome do reino
    │   ├── Agendamento.tsx            formulário com horários livres
    │   └── admin/                     abas do painel
    ├── lib/                           cliente da API, tipos, formatação e runas
    └── public/
        ├── img/                       Yggdrasil e fotos da galeria
        └── videos/                    vídeo do topo (hero.mp4, já incluído)
```

## Próximos passos

- [ ] Trocar o login simples por Spring Security com senha criptografada (BCrypt) e JWT.
- [ ] Upload do vídeo e das fotos da galeria pelo painel.
- [ ] Testes automatizados com JUnit e MockMvc.
- [ ] Confirmação automática do agendamento por WhatsApp.
- [ ] Deploy da API (Render ou Railway). O front já tem modo demonstração para a Vercel.

## Créditos

- Fotos da seção "sobre" e de parte da galeria: [Unsplash](https://unsplash.com).
- Fotos de tranças nórdicas e de ferramentas: geradas com IA.
- Ícones: [Font Awesome](https://fontawesome.com) (licença Free).
- Fontes: [Google Fonts](https://fonts.google.com).

## Autor

**Aquiles Miranda Bonifácio**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Aquiles%20Miranda%20Bonifácio-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/aquilesmb)
