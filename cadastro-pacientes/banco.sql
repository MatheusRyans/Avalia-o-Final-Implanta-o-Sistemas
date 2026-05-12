-- Execute este SQL no Supabase → SQL Editor

CREATE TABLE pacientes (
  id         SERIAL PRIMARY KEY,
  nome       VARCHAR(150) NOT NULL,
  celular    VARCHAR(20)  NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  criado_em  TIMESTAMP    DEFAULT NOW()
);

-- Habilitar acesso pela anon key (Row Level Security)
ALTER TABLE pacientes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permitir leitura pública" ON pacientes
  FOR SELECT USING (true);

CREATE POLICY "Permitir inserção pública" ON pacientes
  FOR INSERT WITH CHECK (true);
