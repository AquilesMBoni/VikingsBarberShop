# Vikings Barber Shop

Site de uma barbearia temática viking, com painel de administrador para o barbeiro. É a evolução do projeto **Corte Nobre** (HTML, CSS e Bootstrap): o conteúdo deixou de ser fixo no HTML e passou a vir de uma API com banco de dados.

> Projeto de portfólio. Nome, endereço, telefone, WhatsApp e depoimentos são fictícios.

## Tecnologias

| Camada | Tecnologias |
| --- | --- |
| Backend | Java 17, Spring Boot 3.5 (Web, Data JPA, Validation), Maven, Swagger (springdoc-openapi) |
| Banco | SQLite (arquivo `backend/data/vikings.db`) |
| Frontend | React 19 com Next.js 16 (App Router), TypeScript e Font Awesome 7 |
| IDE | IntelliJ IDEA |

## 💡 Sobre o IntelliJ IDEA

O **IntelliJ IDEA é uma novidade para mim**: este é o primeiro projeto que monto do zero nele. Escolhi a IDE porque ela é muito usada com Java e Spring Boot: importa o Maven sozinha, mostra os endpoints do Spring e roda a aplicação com um clique.

O que aprendi para rodar o backend nele:

1. **File → Open** e escolha a pasta `backend` (é ali que está o `pom.xml`).
2. Na primeira vez, aceite **Trust Project** e espere o IntelliJ baixar as dependências do Maven (barra de progresso no canto inferior direito).
3. Se ele pedir um JDK, vá em **File → Project Structure → SDK** e escolha ou baixe um JDK 17 ou mais novo.
4. Abra `src/main/java/br/com/vikings/barbershop/VikingsBarberApplication.java` e clique no **▶ verde** ao lado do `main`.
5. Quando aparecer `Started VikingsBarberApplication` no console, a API está no ar em `http://localhost:8080`.

Atalhos que ajudaram:

- `Shift` duas vezes: procura qualquer arquivo, classe ou ação.
- `Ctrl + Alt + L` (`⌘ + ⌥ + L` no Mac): formata o código.
- `Alt + Enter` (`⌥ + Enter`): sugestões rápidas, como importar uma classe.
- Painel **Maven** (lateral direita): recarregar dependências com o botão 🔄.

O frontend também pode ser aberto no IntelliJ IDEA Ultimate, mas funciona igual no VS Code.

## Funcionalidades

### Site

- **Topo com parallax**: ao rolar, o vídeo sobe mais devagar que a página (parallax), escurece e dá lugar à Yggdrasil.
- **Runas que formam palavras**: o texto do topo volta a ser runas ao rolar, e no centro as runas formam o nome da barbearia.
- **Letter Fade-in com runas no site todo**: cada letra surge como uma runa neon do Futhark Antigo e se transforma na letra correspondente (`lib/runas.ts` faz a transliteração). Leitores de tela recebem o texto completo.
- **Runas neon azuis** sobem pelas laterais enquanto a página rola; quanto mais rápido, mais brilham.
- **Yggdrasil no fundo**: depois do topo, a árvore fica fixa atrás do conteúdo até o rodapé (as laterais podem ser cortadas em telas estreitas).
- **Visual de livro de RPG nórdico**: cada seção tem o nome de um reino em letra gótica (Midgard, Asgard, Valhalla...) e palavras gigantes na vertical com textura gasta.
- **Ícones do Font Awesome** nas redes sociais, no contato e nos serviços.
- Serviços e preços vindos da API, em formato de quadro de preços.
- Pacotes promocionais com preço original riscado, valor da economia e porcentagem de desconto.
- Agendamento real: o formulário mostra só os horários livres do dia, bloqueia domingos e segundas e grava o pedido no banco.
- Os botões "Agendar" dos serviços e pacotes já deixam a opção escolhida no formulário.
- Máscara de telefone, botão flutuante de WhatsApp e layout responsivo.
- Respeita a configuração de movimento reduzido do sistema (sem parallax e sem animação de letras).

### Painel do barbeiro (`/admin`)

- **Agendamentos**: lista dos pedidos, filtro por próximos e pendentes, troca de situação (aguardando, confirmado, atendido, cancelado) e link para responder o cliente no WhatsApp.
- **Serviços e preços**: alterar preço, duração, descrição e ordem; criar, desativar ou excluir serviços; marcar o "mais pedido".
- **Pacotes promocionais**: montar combos escolhendo os serviços, com a conta ao vivo de quanto o cliente economiza. Datas de início e fim opcionais: a promoção some do site sozinha quando acaba.
- **Informações do site**: nome, textos do topo, vídeo e imagem de capa, texto "sobre", endereço, telefone, WhatsApp, e-mail, redes sociais e horários.

## Como executar

Você vai precisar de **JDK 17+**, **Node.js 20+** e do IntelliJ IDEA (a versão Community gratuita serve).

### 1. Backend (IntelliJ)

Siga os passos da seção [Sobre o IntelliJ IDEA](#-sobre-o-intellij-idea). Na primeira execução, o banco `backend/data/vikings.db` é criado com serviços e pacotes de exemplo.

Pelo terminal, também funciona:

```bash
cd backend
mvn spring-boot:run
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local   # no Windows: copy .env.local.example .env.local
npm run dev
```

Abra `http://localhost:3000`. O painel fica em `http://localhost:3000/admin`.

Se a API estiver desligada, o site abre com conteúdo de exemplo e mostra um aviso.

### 3. Acesso ao painel

| Usuário | Senha |
| --- | --- |
| `barbeiro` | `vikings123` |

**Troque a senha antes de publicar.** Ela fica em `backend/src/main/resources/application.properties` ou pode ser definida pelas variáveis de ambiente `ADMIN_USER` e `ADMIN_PASSWORD`.

### 4. Vídeo do topo

O vídeo não vem no projeto. Baixe um vídeo gratuito de barbearia (por exemplo, no [Pexels](https://www.pexels.com/search/videos/barber/)) e salve como `frontend/public/videos/hero.mp4`. Outra opção é colar o link de um `.mp4` no painel, em **Informações do site → Vídeo do topo**. Enquanto não houver vídeo, aparece a imagem de capa com o mesmo efeito.

## Estrutura

```text
VikingsBarberShop/
├── backend/                         API Spring Boot (abrir no IntelliJ)
│   ├── pom.xml
│   ├── data/                        banco SQLite (criado ao rodar)
│   └── src/main/
│       ├── java/br/com/vikings/barbershop/
│       │   ├── config/              CORS, interceptador e dados iniciais
│       │   ├── controller/          rotas públicas, login e painel
│       │   ├── dto/                 records de entrada e saída
│       │   ├── exception/           erros e respostas padronizadas
│       │   ├── model/               entidades JPA
│       │   ├── repository/          Spring Data JPA
│       │   ├── security/            login e token do painel
│       │   └── service/             regras de negócio
│       └── resources/
│           ├── application.properties
│           └── schema.sql           criação das tabelas
└── frontend/                        Next.js
    ├── app/
    │   ├── page.tsx                 site público
    │   ├── globals.css              tema e efeitos
    │   └── admin/                   painel do barbeiro
    ├── components/
    │   ├── HeroYggdrasil.tsx        vídeo com parallax e runas do topo
    │   ├── FundoYggdrasil.tsx       árvore fixa no fundo
    │   ├── RunasNeon.tsx            runas neon que sobem ao rolar
    │   ├── Reino.tsx                cabeçalho de seção com o nome do reino
    │   ├── LetterFade.tsx           letras que surgem de runas
    │   ├── Agendamento.tsx          formulário com horários livres
    │   └── admin/                   abas do painel
    └── lib/                         cliente da API, tipos, formatação e runas
```

## Rotas da API

Com a API rodando, a documentação interativa (Swagger) fica em **http://localhost:8080/swagger-ui.html**. Lá dá para testar todas as rotas pelo navegador.

Para testar as rotas do painel no Swagger:

1. Abra **Login → POST /api/auth/login**, clique em **Try it out** e envie `{ "usuario": "barbeiro", "senha": "vikings123" }`.
2. Copie o valor de `token` da resposta.
3. Clique em **Authorize** (cadeado no topo), cole o token e confirme.


| Método | Rota | Uso |
| --- | --- | --- |
| GET | `/api/site` | Informações do site |
| GET | `/api/servicos` | Serviços ativos |
| GET | `/api/pacotes` | Pacotes em vigor |
| GET | `/api/agendamentos/horarios?data=AAAA-MM-DD` | Horários livres do dia |
| POST | `/api/agendamentos` | Novo pedido de horário |
| POST | `/api/auth/login` | Login do barbeiro (devolve o token) |
| PUT | `/api/admin/site` | Editar informações do site |
| GET, POST, PUT, DELETE | `/api/admin/servicos` | Gerenciar serviços |
| GET, POST, PUT, DELETE | `/api/admin/pacotes` | Gerenciar pacotes |
| GET | `/api/admin/agendamentos` | Listar pedidos |
| PATCH | `/api/admin/agendamentos/{id}/status` | Mudar a situação do pedido |

As rotas `/api/admin/**` exigem o cabeçalho `Authorization: Bearer <token>`.

## Regras de negócio

- A barbearia abre de terça a sábado. Sábado tem menos horários (fecha às 17h).
- Um horário ocupado não pode ser reservado de novo, a menos que o pedido anterior seja cancelado.
- O preço de um pacote precisa ser menor que a soma dos serviços.
- Serviços e pacotes com agendamentos não são excluídos, apenas desativados, para não perder o histórico.
- O agendamento guarda o nome e o valor do serviço no momento do pedido. Mudar o preço depois não altera pedidos antigos.

## Próximos passos

- Trocar o login simples por Spring Security com senha criptografada (BCrypt).
- Upload do vídeo e das fotos da galeria pelo painel.
- Testes automatizados dos serviços com JUnit.

## Autor

Leandro Alves Miranda
