-- ================================
-- MURAL DIGITAL ESCOLAR - SUPABASE
-- ================================

-- 1. CRIAR TABELA DE AVISOS
CREATE TABLE IF NOT EXISTS avisos (
    id BIGSERIAL PRIMARY KEY,
    titulo TEXT NOT NULL,
    conteudo TEXT NOT NULL,
    data_publicacao TIMESTAMP DEFAULT NOW()
);

-- 2. ATIVAR ROW LEVEL SECURITY
ALTER TABLE avisos ENABLE ROW LEVEL SECURITY;

-- 3. PERMITIR LEITURA DOS AVISOS (SELECT)
CREATE POLICY "Permitir leitura de avisos"
ON avisos
FOR SELECT
USING (true);

-- 4. PERMITIR INSERÇÃO DE AVISOS (INSERT)
CREATE POLICY "Permitir inserir avisos"
ON avisos
FOR INSERT
WITH CHECK (true);

-- 5. PERMITIR EXCLUSÃO DE AVISOS (DELETE)
CREATE POLICY "Permitir excluir avisos"
ON avisos
FOR DELETE
USING (true);

-- 6. AVISO DE TESTE (OPCIONAL)
INSERT INTO avisos (titulo, conteudo)
VALUES (
    'Bem-vindos ao Mural Digital',
    'Este é um aviso de exemplo do mural digital escolar.'
);