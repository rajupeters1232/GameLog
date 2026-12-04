# Especificação Inicial de Sistema: GameLog (Gerenciador de Coleção de Jogos e Backlog)

## 1. Objetivo
O GameLog é uma plataforma web projetada para entusiastas de videogames que buscam organizar sua coleção pessoal e gerenciar seu backlog de jogos de forma simples e centralizada. O sistema permite que os jogadores registrem títulos, acompanhem o status de progresso (como *Quero Jogar*, *Jogando* ou *Zerado*), contabilizem horas jogadas e atribuam avaliações individuais. A aplicação resolve a dispersão de informações e a falta de controle sobre jogos pendentes através de uma interface intuitiva, acessível diretamente via navegador web sem necessidade de instalação local.

## 2. Usuários
- **Jogador (Gamer):** Usuário comum da plataforma. Pode realizar auto-cadastro, autenticar-se no sistema, adicionar novos jogos à sua coleção pessoal, atualizar o status de progresso, registrar tempo de jogo em horas, atribuir notas e realizar consultas e filtragens na sua biblioteca.
- **Administrador (Admin):** Usuário com privilégios avançados de gestão. Possui todas as funcionalidades do Jogador, acrescido do direito de gerenciar a biblioteca global de títulos do sistema (cadastrar, editar e remover jogos do catálogo geral de referência da aplicação).

## 3. Casos de uso principais
- **UC01: Cadastrar e Autenticar Usuário:** Permite que novos jogadores criem uma conta informando nome, e-mail e senha, e realizem login seguro para acessar seu painel privado.
- **UC02: Adicionar Jogo à Coleção Pessoal:** O jogador seleciona um título e registra a plataforma (ex.: PC, PlayStation, Xbox, Nintendo Switch) e o status inicial no seu backlog.
- **UC03: Atualizar Progresso e Avaliação de Jogo:** O jogador altera o status do jogo (ex.: de *Jogando* para *Zerado*), atualiza o total de horas jogadas e atribui uma nota de 1 a 5 estrelas.
- **UC04: Consultar e Filtrar Coleção de Jogos:** O jogador visualiza sua lista completa de jogos, aplicando filtros por status de progresso, plataforma ou busca por nome.
- **UC05: Gerenciar Biblioteca Global de Títulos (Administrador):** O administrador cadastra e mantém atualizado o acervo padrão de jogos disponíveis para seleção na plataforma.

## 4. Requisitos funcionais
- **RF01:** O sistema deve permitir o cadastro de novos usuários solicitando os campos obrigatórios: nome, e-mail (único) e senha.
- **RF02:** O sistema deve permitir a autenticação de usuários previamente cadastrados através do fornecimento de e-mail e senha.
- **RF03:** O sistema deve permitir que o jogador autenticado adicione jogos à sua coleção pessoal, informando a plataforma e o status no backlog (*Quero Jogar*, *Jogando*, *Zerado*, *Abandonado*).
- **RF04:** O sistema deve permitir a atualização das informações de um jogo na coleção, incluindo alteração de status, registro de horas jogadas e atribuição de nota (de 1 a 5).
- **RF05:** O sistema deve permitir que o jogador remova qualquer item cadastrado em sua coleção pessoal.
- **RF06:** O sistema deve permitir a busca, ordenação e filtragem dos jogos da coleção pessoal por status, plataforma, nota ou data de atualização.
- **RF07:** O sistema deve permitir que usuários com perfil de Administrador realizem a gestão (inclusão, edição e exclusão) dos títulos da biblioteca global do sistema.

## 5. Requisitos não funcionais
- **RNF01 (Segurança - Criptografia de Senha):** As senhas de acesso dos usuários devem ser obrigatoriamente armazenadas no banco de dados na forma de hash criptográfico seguro (utilizando `bcrypt` ou `argon2`), sendo estritamente proibido o armazenamento de senhas em texto puro.
- **RNF02 (Segurança - Validação no Servidor):** Todos os dados submetidos por formulários devem ser validados no lado do servidor (backend/API), garantindo que regras de negócio e tipos de dados não possam ser burlados no navegador.
- **RNF03 (Segurança - Prevenção contra SQL Injection):** Todas as consultas ao banco de dados devem ser executadas com consultas parametrizadas (*prepared statements*) ou através de um ORM com tipagem estática, eliminando qualquer risco de injeção de SQL.
- **RNF04 (Segurança - Gestão de Credenciais e Variáveis de Ambiente):** Nenhuma senha, chave de API ou string de conexão com o banco de dados pode estar gravada no código-fonte ou enviada ao repositório Git, devendo ser injetada exclusivamente via Variáveis de Ambiente (`.env`).
- **RNF05 (Desempenho e Interface):** A aplicação deve possuir interface web responsiva (compatível com dispositivos móveis e desktops) com tempo de resposta das requisições inferior a 2 segundos em conexões padrão.
- **RNF06 (Controle de Acesso e Sessão):** O sistema deve validar a sessão ativa e as permissões do usuário em cada rota protegida, impedindo acessos não autorizados por alteração direta da URL no navegador.

## 6. Modelo de dados (DER simples)
O modelo de dados do GameLog é composto por duas tabelas principais conectadas por um relacionamento de um-para-muitos (1:N), utilizando chave estrangeira (*Foreign Key*) para assegurar a integridade referencial dos dados.

### Tabela: `usuarios`
| Campo | Tipo de Dado | Restrições | Descrição |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER / SERIAL | PRIMARY KEY, AUTO_INCREMENT | Identificador único do usuário |
| `nome` | VARCHAR(100) | NOT NULL | Nome completo do usuário |
| `email` | VARCHAR(150) | NOT NULL, UNIQUE | E-mail utilizado como login |
| `senha_hash` | VARCHAR(255) | NOT NULL | Hash criptográfico da senha |
| `tipo_usuario` | VARCHAR(20) | NOT NULL, DEFAULT 'GAMER' | Perfil de acesso ('GAMER' ou 'ADMIN') |
| `criado_em` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Data e hora de criação da conta |

### Tabela: `jogos_colecao`
| Campo | Tipo de Dado | Restrições | Descrição |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER / SERIAL | PRIMARY KEY, AUTO_INCREMENT | Identificador único do item da coleção |
| `usuario_id` | INTEGER | FOREIGN KEY (`usuarios.id`), NOT NULL, ON DELETE CASCADE | Chave estrangeira referenciando o proprietário |
| `titulo` | VARCHAR(150) | NOT NULL | Nome do jogo cadastrado |
| `plataforma` | VARCHAR(50) | NOT NULL | Plataforma (ex.: PC, PS5, Xbox Series, Switch) |
| `status` | VARCHAR(30) | NOT NULL | Status no backlog ('Quero Jogar', 'Jogando', 'Zerado', 'Abandonado') |
| `nota` | INTEGER | CHECK (nota >= 1 AND nota <= 5), NULLABLE | Avaliação do jogador (1 a 5) |
| `horas_jogadas` | INTEGER | DEFAULT 0 | Total de tempo jogado em horas |
| `atualizado_em` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Data da última alteração do registro |

### Descrição dos Relacionamentos:
- **`usuarios` (1) ───< (N) `jogos_colecao`:** Um usuário pode possuir múltiplos registros de jogos em sua coleção (`jogos_colecao`), enquanto cada item da coleção está estritamente associado a um único usuário através da chave estrangeira `jogos_colecao.usuario_id`.

## 7. Critérios de aceite
- **CA01 (Ref. RF01 - Cadastro de Usuário):**
  - **Dado que** o visitante acessa a página de registro do sistema,
  - **quando** ele preenche um nome válido, um e-mail não cadastrado e uma senha com no mínimo 6 caracteres, e confirma o envio,
  - **então** o sistema salva o usuário no banco com a senha em hash criptográfico e o redireciona para a tela de login com uma mensagem de confirmação.
- **CA02 (Ref. RF02 - Login de Usuário):**
  - **Dado que** o usuário possui uma conta ativa no sistema,
  - **quando** ele fornece seu e-mail e senha corretos no formulário de login,
  - **então** o sistema valida as credenciais, inicia a sessão autenticada e o redireciona para o painel da sua coleção de jogos.
- **CA03 (Ref. RF03 - Adicionar Jogo à Coleção):**
  - **Dado que** o jogador está autenticado na aplicação,
  - **quando** ele insere o título do jogo, escolhe a plataforma e define o status inicial como "Quero Jogar", clicando em salvar,
  - **então** o backend valida as informações, grava o novo registro na tabela `jogos_colecao` associado ao `usuario_id` do jogador e exibe o item na listagem.
- **CA04 (Ref. RF04 - Atualizar Progresso no Backlog):**
  - **Dado que** o jogador possui um jogo em sua lista pessoal,
  - **quando** ele edita o status para "Zerado", atribui a nota 5 e informa 35 horas jogadas, confirmando a alteração,
  - **então** o banco de dados atualiza o registro correspondente e a interface exibe as informações atualizadas em tempo real.
- **CA05 (Ref. RF05 - Remover Jogo da Coleção):**
  - **Dado que** o jogador visualiza um jogo em sua lista,
  - **quando** ele seleciona o botão "Remover" e confirma a caixa de diálogo,
  - **então** o sistema deleta o registro da tabela `jogos_colecao` e remove o card da tela.
- **CA06 (Ref. RF06 - Consultar e Filtrar Coleção):**
  - **Dado que** o jogador acessa sua coleção com diversos jogos cadastrados,
  - **quando** ele aplica o filtro por status "Jogando",
  - **então** o sistema realiza uma busca filtrada no banco e exibe exclusivamente os jogos correspondentes ao status selecionado.
- **CA07 (Ref. RF07 - Restrição de Acesso Administrativo):**
  - **Dado que** um usuário com perfil 'GAMER' tenta acessar a rota restrita `/admin/jogos`,
  - **quando** a requisição é interceptada pela camada de autenticação/middleware do servidor,
  - **então** o acesso é negado, a requisição é interrompida e o usuário é redirecionado para a página principal com aviso de erro.

## 8. Decisão de stack e deploy
- **Stack Tecnológica Escolhida:**
  - **Frontend & Backend (Full-stack):** Node.js com Next.js (React e TypeScript) utilizando a arquitetura App Router.
  - **Interface & Estilização:** Tailwind CSS para desenvolvimento responsivo e estilização moderna.
  - **Banco de Dados Relacional:** PostgreSQL hospedado na nuvem via plataforma Neon (Neon Postgres).
  - **Camada de Dados / ORM:** Prisma ORM para manipulação segura do banco, suporte a migrações e consultas parametrizadas tipadas.
  - **Autenticação:** NextAuth.js com sessões via JWT e biblioteca `bcryptjs` para hashing de senhas.
- **Destino de Deploy:**
  - **Hospedagem da Aplicação Web:** Vercel (conectada diretamente ao repositório público no GitHub para deploy automatizado a cada `git push`).
  - **Hospedagem do Banco de Dados:** Neon Postgres (integrado ao projeto na Vercel via variáveis de ambiente).
- **Justificativa de Compatibilidade:**
  - A stack Next.js/Node.js possui compatibilidade nativa de 100% com a infraestrutura serverless da Vercel (criadora do Next.js). Isso elimina a necessidade de configurar ou manter servidores Web/PHP tradicionais ativos. O banco de dados PostgreSQL na nuvem (Neon) aceita conexões SSL seguras e se conecta ao Next.js através da variável de ambiente `DATABASE_URL` configurada diretamente no painel da Vercel. Essa arquitetura garante conformidade total com os checklists de segurança (sem senhas no repositório), excelente desempenho e publicação gratuita e estável para avaliação.
