-- Estrutura do banco SQLite da Vikings Barber Shop.
-- "IF NOT EXISTS" faz com que os dados sejam mantidos entre reinicializações.

CREATE TABLE IF NOT EXISTS site_config (
    id               INTEGER PRIMARY KEY,
    nome_barbearia   TEXT NOT NULL,
    slogan           TEXT,
    hero_titulo      TEXT,
    hero_subtitulo   TEXT,
    hero_video_url   TEXT,
    hero_poster_url  TEXT,
    sobre_titulo     TEXT,
    sobre_texto      TEXT,
    endereco         TEXT,
    cidade           TEXT,
    cep              TEXT,
    telefone         TEXT,
    whatsapp         TEXT,
    email            TEXT,
    instagram        TEXT,
    facebook         TEXT,
    horario_semana   TEXT,
    horario_sabado   TEXT,
    horario_fechado  TEXT
);

CREATE TABLE IF NOT EXISTS servico (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    nome             TEXT    NOT NULL,
    descricao        TEXT,
    preco            NUMERIC NOT NULL,
    duracao_minutos  INTEGER NOT NULL,
    destaque         INTEGER NOT NULL DEFAULT 0,
    ativo            INTEGER NOT NULL DEFAULT 1,
    ordem            INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS pacote (
    id                 INTEGER PRIMARY KEY AUTOINCREMENT,
    nome               TEXT    NOT NULL,
    descricao          TEXT,
    preco_promocional  NUMERIC NOT NULL,
    data_inicio        TEXT,
    data_fim           TEXT,
    ativo              INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS pacote_servico (
    pacote_id   INTEGER NOT NULL REFERENCES pacote(id) ON DELETE CASCADE,
    servico_id  INTEGER NOT NULL REFERENCES servico(id),
    PRIMARY KEY (pacote_id, servico_id)
);

CREATE TABLE IF NOT EXISTS agendamento (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    nome_cliente   TEXT NOT NULL,
    telefone       TEXT NOT NULL,
    servico_id     INTEGER REFERENCES servico(id),
    pacote_id      INTEGER REFERENCES pacote(id),
    descricao_item TEXT NOT NULL,
    valor          NUMERIC NOT NULL,
    data           TEXT NOT NULL,
    horario        TEXT NOT NULL,
    observacoes    TEXT,
    status         TEXT NOT NULL,
    criado_em      TEXT NOT NULL
);
