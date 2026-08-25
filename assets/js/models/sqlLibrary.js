export const sqlLibrary = [
  {
    id: 'consulta',
    title: 'Consultas básicas',
    items: [
      {
        title: 'SELECT',
        description: 'Consulta informações armazenadas em uma tabela.',
        code: 'SELECT * FROM usuarios;'
      },
      {
        title: 'Selecionar colunas',
        description: 'Retorna somente as colunas que você realmente precisa.',
        code: `SELECT nome, email\nFROM usuarios;`
      },
      {
        title: 'AS',
        description: 'Cria um apelido para uma coluna ou tabela, deixando o resultado mais legível.',
        code: `SELECT nome AS "Nome do Usuário"\nFROM usuarios;`
      },
      {
        title: 'DISTINCT',
        description: 'Remove valores duplicados do resultado.',
        code: `SELECT DISTINCT cidade\nFROM usuarios;`
      }
    ]
  },
  {
    id: 'filtros',
    title: 'Filtros',
    items: [
      {
        title: 'WHERE',
        description: 'Filtra os registros antes de retorná-los.',
        code: `SELECT *\nFROM usuarios\nWHERE idade >= 18;`
      },
      {
        title: 'AND / OR',
        description: 'Combina duas ou mais condições de busca.',
        code: `SELECT *\nFROM usuarios\nWHERE idade >= 18\n  AND cidade = 'Curitiba';`
      },
      {
        title: 'IN',
        description: 'Verifica se um valor pertence a uma lista de opções.',
        code: `SELECT *\nFROM usuarios\nWHERE cidade IN ('Curitiba', 'São Paulo', 'Londrina');`
      },
      {
        title: 'BETWEEN',
        description: 'Busca valores dentro de um intervalo.',
        code: `SELECT *\nFROM produtos\nWHERE preco BETWEEN 100 AND 500;`
      },
      {
        title: 'LIKE / ILIKE',
        description: 'LIKE faz busca por padrão e ILIKE ignora maiúsculas/minúsculas no PostgreSQL.',
        code: `SELECT *\nFROM usuarios\nWHERE nome ILIKE '%maicon%';`
      },
      {
        title: 'IS NULL / IS NOT NULL',
        description: 'Testa se um campo possui ou não possui valor NULL.',
        code: `SELECT *\nFROM usuarios\nWHERE telefone IS NULL;`
      }
    ]
  },
  {
    id: 'ordem',
    title: 'Ordenação e paginação',
    items: [
      {
        title: 'ORDER BY',
        description: 'Ordena o resultado crescendo (ASC) ou decrescendo (DESC).',
        code: `SELECT *\nFROM produtos\nORDER BY preco DESC;`
      },
      {
        title: 'LIMIT',
        description: 'Limita a quantidade de registros retornados.',
        code: `SELECT *\nFROM produtos\nLIMIT 10;`
      },
      {
        title: 'OFFSET',
        description: 'Pula uma quantidade de registros. Muito usado junto com LIMIT em paginação.',
        code: `SELECT *\nFROM produtos\nLIMIT 10 OFFSET 20;`
      }
    ]
  },
  {
    id: 'joins',
    title: 'JOINs',
    items: [
      {
        title: 'INNER JOIN',
        description: 'Combina tabelas e retorna apenas os registros que possuem correspondência nas duas.',
        code: `SELECT pedidos.id, usuarios.nome\nFROM pedidos\nINNER JOIN usuarios\n  ON usuarios.id = pedidos.usuario_id;`
      },
      {
        title: 'LEFT JOIN',
        description: 'Mantém todos os registros da tabela da esquerda, mesmo sem correspondência.',
        code: `SELECT usuarios.nome, pedidos.id\nFROM usuarios\nLEFT JOIN pedidos\n  ON pedidos.usuario_id = usuarios.id;`
      },
      {
        title: 'RIGHT JOIN',
        description: 'Mantém todos os registros da tabela da direita.',
        code: `SELECT usuarios.nome, pedidos.id\nFROM usuarios\nRIGHT JOIN pedidos\n  ON pedidos.usuario_id = usuarios.id;`
      },
      {
        title: 'FULL OUTER JOIN',
        description: 'Traz registros correspondentes e também os que existem somente em uma das tabelas.',
        code: `SELECT *\nFROM usuarios\nFULL OUTER JOIN pedidos\n  ON pedidos.usuario_id = usuarios.id;`
      },
      {
        title: 'CROSS JOIN',
        description: 'Combina cada registro da primeira tabela com todos os registros da segunda.',
        code: `SELECT *\nFROM cores\nCROSS JOIN tamanhos;`
      }
    ]
  },
  {
    id: 'agregacao',
    title: 'Funções de agregação',
    items: [
      {
        title: 'COUNT',
        description: 'Conta registros ou valores.',
        code: `SELECT COUNT(*) AS total\nFROM usuarios;`
      },
      {
        title: 'SUM',
        description: 'Soma valores numéricos.',
        code: `SELECT SUM(valor) AS total\nFROM pedidos;`
      },
      {
        title: 'AVG',
        description: 'Calcula a média dos valores.',
        code: `SELECT AVG(salario) AS media\nFROM funcionarios;`
      },
      {
        title: 'MAX / MIN',
        description: 'Encontra o maior e o menor valor.',
        code: `SELECT\n  MAX(preco) AS maior,\n  MIN(preco) AS menor\nFROM produtos;`
      },
      {
        title: 'GROUP BY',
        description: 'Agrupa registros para calcular totais, médias e quantidades por categoria.',
        code: `SELECT cidade, COUNT(*) AS quantidade\nFROM usuarios\nGROUP BY cidade;`
      },
      {
        title: 'HAVING',
        description: 'Filtra os grupos criados pelo GROUP BY.',
        code: `SELECT cidade, COUNT(*) AS quantidade\nFROM usuarios\nGROUP BY cidade\nHAVING COUNT(*) > 10;`
      }
    ]
  },
  {
    id: 'crud',
    title: 'CRUD',
    items: [
      {
        title: 'INSERT',
        description: 'Adiciona um novo registro à tabela.',
        code: `INSERT INTO usuarios (nome, email)\nVALUES ('João', 'joao@email.com');`
      },
      {
        title: 'INSERT múltiplo',
        description: 'Insere vários registros em uma única operação.',
        code: `INSERT INTO usuarios (nome, email)\nVALUES\n  ('João', 'joao@email.com'),\n  ('Maria', 'maria@email.com'),\n  ('Pedro', 'pedro@email.com');`
      },
      {
        title: 'RETURNING',
        description: 'Devolve o registro afetado no PostgreSQL.',
        code: `INSERT INTO usuarios (nome, email)\nVALUES ('João', 'joao@email.com')\nRETURNING *;`
      },
      {
        title: 'UPDATE',
        description: 'Altera dados de registros existentes.',
        code: `UPDATE usuarios\nSET nome = 'João Silva'\nWHERE id = 10;`
      },
      {
        title: 'DELETE',
        description: 'Remove registros de uma tabela.',
        code: `DELETE FROM usuarios\nWHERE id = 10;`
      }
    ]
  },
  {
    id: 'ddl',
    title: 'Estrutura do banco',
    items: [
      {
        title: 'CREATE TABLE',
        description: 'Cria uma nova tabela e define suas colunas e regras.',
        code: `CREATE TABLE usuarios (\n  id SERIAL PRIMARY KEY,\n  nome VARCHAR(100) NOT NULL,\n  email VARCHAR(150) UNIQUE NOT NULL,\n  idade INTEGER,\n  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);`
      },
      {
        title: 'ALTER TABLE',
        description: 'Modifica a estrutura de uma tabela existente.',
        code: `ALTER TABLE usuarios\nADD COLUMN telefone VARCHAR(20);`
      },
      {
        title: 'DROP TABLE',
        description: 'Remove a tabela e seus dados. Use com muito cuidado.',
        code: `DROP TABLE usuarios;`
      },
      {
        title: 'TRUNCATE',
        description: 'Remove rapidamente todos os registros mantendo a estrutura.',
        code: `TRUNCATE TABLE usuarios;`
      }
    ]
  },
  {
    id: 'constraints',
    title: 'Constraints',
    items: [
      {
        title: 'PRIMARY KEY',
        description: 'Identifica unicamente cada registro da tabela.',
        code: 'id SERIAL PRIMARY KEY'
      },
      {
        title: 'FOREIGN KEY',
        description: 'Cria relacionamento entre tabelas e mantém integridade.',
        code: `usuario_id INTEGER\nREFERENCES usuarios(id)`
      },
      {
        title: 'UNIQUE',
        description: 'Impede que determinado valor se repita.',
        code: 'email VARCHAR(150) UNIQUE'
      },
      {
        title: 'NOT NULL',
        description: 'Exige que o campo tenha valor.',
        code: 'nome VARCHAR(100) NOT NULL'
      },
      {
        title: 'CHECK',
        description: 'Impõe uma condição que o valor precisa respeitar.',
        code: 'idade INTEGER CHECK (idade >= 18)'
      }
    ]
  },
  {
    id: 'nulos',
    title: 'NULL, CASE e conversões',
    items: [
      {
        title: 'COALESCE',
        description: 'Retorna o primeiro valor que não seja NULL.',
        code: `SELECT nome,\n  COALESCE(telefone, 'Não informado') AS telefone\nFROM usuarios;`
      },
      {
        title: 'NULLIF',
        description: 'Transforma um valor em NULL quando ele é igual ao valor comparado.',
        code: `SELECT valor / NULLIF(quantidade, 0)\nFROM vendas;`
      },
      {
        title: 'CASE',
        description: 'Cria lógica condicional dentro da consulta.',
        code: `SELECT nome,\n  CASE\n    WHEN idade >= 18 THEN 'Adulto'\n    ELSE 'Menor'\n  END AS faixa_etaria\nFROM usuarios;`
      },
      {
        title: 'CAST',
        description: 'Converte um valor de um tipo para outro.',
        code: `SELECT CAST('123' AS INTEGER);`
      },
      {
        title: ':: — cast do PostgreSQL',
        description: 'Forma curta e muito usada no PostgreSQL.',
        code: `SELECT '123'::INTEGER;`
      }
    ]
  },
  {
    id: 'subqueries',
    title: 'Subqueries e CTE',
    items: [
      {
        title: 'Subquery',
        description: 'Consulta dentro de outra consulta.',
        code: `SELECT *\nFROM produtos\nWHERE preco > (\n  SELECT AVG(preco)\n  FROM produtos\n);`
      },
      {
        title: 'WITH — CTE',
        description: 'Cria uma consulta temporária nomeada para melhorar organização.',
        code: `WITH vendas_por_usuario AS (\n  SELECT usuario_id, SUM(valor) AS total\n  FROM vendas\n  GROUP BY usuario_id\n)\nSELECT *\nFROM vendas_por_usuario\nWHERE total > 1000;`
      },
      {
        title: 'EXISTS',
        description: 'Verifica se uma subconsulta possui pelo menos um registro.',
        code: `SELECT *\nFROM usuarios u\nWHERE EXISTS (\n  SELECT 1\n  FROM pedidos p\n  WHERE p.usuario_id = u.id\n);`
      }
    ]
  },
  {
    id: 'upsert',
    title: 'UPSERT',
    items: [
      {
        title: 'ON CONFLICT',
        description: 'Permite inserir ou atualizar quando ocorre conflito em chave UNIQUE/PRIMARY KEY.',
        code: `INSERT INTO usuarios (email, nome)\nVALUES ('joao@email.com', 'João')\nON CONFLICT (email)\nDO UPDATE SET nome = EXCLUDED.nome;`
      },
      {
        title: 'DO NOTHING',
        description: 'Ignora o INSERT quando já existe o registro conflitante.',
        code: `INSERT INTO usuarios (email, nome)\nVALUES ('joao@email.com', 'João')\nON CONFLICT (email)\nDO NOTHING;`
      }
    ]
  },
  {
    id: 'transacoes',
    title: 'Transações',
    items: [
      {
        title: 'BEGIN',
        description: 'Inicia uma transação.',
        code: 'BEGIN;'
      },
      {
        title: 'COMMIT',
        description: 'Confirma definitivamente as alterações.',
        code: 'COMMIT;'
      },
      {
        title: 'ROLLBACK',
        description: 'Desfaz alterações realizadas desde o BEGIN.',
        code: 'ROLLBACK;'
      },
      {
        title: 'Exemplo prático',
        description: 'Transferência entre contas em uma única operação.',
        code: `BEGIN;\n\nUPDATE contas SET saldo = saldo - 100 WHERE id = 1;\nUPDATE contas SET saldo = saldo + 100 WHERE id = 2;\n\nCOMMIT;`
      }
    ]
  },
  {
    id: 'janela',
    title: 'Funções de janela',
    items: [
      {
        title: 'ROW_NUMBER',
        description: 'Numera cada linha dentro de uma partição.',
        code: `SELECT nome,\n       ROW_NUMBER() OVER (ORDER BY salario DESC) AS posicao\nFROM funcionarios;`
      },
      {
        title: 'RANK / DENSE_RANK',
        description: 'Mostra posições com apoio para empates.',
        code: `SELECT nome,\n       salario,\n       RANK() OVER (ORDER BY salario DESC) AS ranking\nFROM funcionarios;`
      },
      {
        title: 'LAG / LEAD',
        description: 'Compara com o valor anterior ou seguinte.',
        code: `SELECT data,\n       valor,\n       LAG(valor) OVER (ORDER BY data) AS valor_anterior,\n       LEAD(valor) OVER (ORDER BY data) AS valor_seguinte\nFROM vendas;`
      }
    ]
  },
  {
    id: 'performance',
    title: 'Performance e índices',
    items: [
      {
        title: 'CREATE INDEX',
        description: 'Cria um índice para acelerar buscas em colunas frequentes em filtros ou joins.',
        code: `CREATE INDEX idx_usuarios_email\nON usuarios (email);`
      },
      {
        title: 'EXPLAIN ANALYZE',
        description: 'Mostra como o PostgreSQL executa a consulta e ajuda a localizar gargalos.',
        code: `EXPLAIN ANALYZE\nSELECT *\nFROM usuarios\nWHERE cidade = 'Curitiba';`
      },
      {
        title: 'Quando usar índice',
        description: 'Índices ajudam em leitura, mas devem ser usados com critério em tabelas com grande volume de escrita.',
        code: `-- bom para filtros frequentes\nCREATE INDEX idx_clientes_status ON clientes(status);`
      }
    ]
  },
  {
    id: 'erros',
    title: 'Erros comuns',
    items: [
      {
        title: 'Comparar NULL com =',
        description: 'NULL não é igual a nada. Use IS NULL ou IS NOT NULL.',
        code: `SELECT *\nFROM usuarios\nWHERE telefone IS NULL;`
      },
      {
        title: 'DELETE sem WHERE',
        description: 'É um dos erros mais perigosos em bancos de produção.',
        code: `DELETE FROM usuarios\nWHERE id = 10;`
      },
      {
        title: 'SELECT * em consultas grandes',
        description: 'Leitura desnecessária de colunas aumenta custo e pode afetar a performance.',
        code: `SELECT id, nome, email\nFROM usuarios;`
      }
    ]
  },
  {
    id: 'ordem-sql',
    title: 'Estrutura completa da consulta',
    items: [
      {
        title: 'Ordem mental da consulta',
        description: 'Essa é a sequência mais comum para montar uma consulta SQL complexa.',
        code: `SELECT colunas\nFROM tabela\nJOIN outra_tabela ON ...\nWHERE condicao\nGROUP BY colunas\nHAVING condicao_do_grupo\nORDER BY colunas\nLIMIT quantidade;`
      },
      {
        title: 'Dica prática',
        description: 'Normalmente você começa pensando em FROM, depois JOIN, filtros, agrupamento e só no fim a apresentação.',
        code: `-- fluxo típico\nSELECT u.nome, COUNT(p.id) AS total\nFROM usuarios u\nLEFT JOIN pedidos p ON p.usuario_id = u.id\nWHERE u.ativo = true\nGROUP BY u.id, u.nome\nHAVING COUNT(p.id) > 0\nORDER BY total DESC\nLIMIT 10;`
      }
    ]
  },
  {
    id: 'resumo',
    title: 'Resumo rápido',
    items: [
      {
        title: 'Mapa mental do SQL',
        description: 'Resumo dos comandos mais usados em um dia de trabalho com banco.',
        code: `SELECT   -> consulta dados\nFROM     -> de onde vêm os dados\nJOIN     -> relaciona tabelas\nWHERE    -> filtra linhas\nGROUP BY -> agrupa registros\nHAVING   -> filtra grupos\nORDER BY -> ordena resultados\nLIMIT    -> limita resultado\nCOUNT    -> conta registros\nSUM      -> soma valores\nAVG      -> calcula média\nINSERT   -> insere dados\nUPDATE   -> altera dados\nDELETE   -> remove dados\nCASE     -> condicional\nCOALESCE -> trata NULL\nWITH     -> CTE / subconsulta nomeada`
      }
    ]
  },
  {
    id: 'avancado',
    title: 'Consultas práticas',
    items: [
      {
        title: 'Últimos registros',
        description: 'Busca os registros mais recentes.',
        code: `SELECT *\nFROM usuarios\nORDER BY criado_em DESC\nLIMIT 10;`
      },
      {
        title: 'Quantidade por status',
        description: 'Monta um resumo dos registros separados por status.',
        code: `SELECT status, COUNT(*) AS quantidade\nFROM processos\nGROUP BY status\nORDER BY quantidade DESC;`
      },
      {
        title: 'Registros sem relacionamento',
        description: 'Encontra usuários que ainda não possuem nenhum pedido.',
        code: `SELECT u.*\nFROM usuarios u\nLEFT JOIN pedidos p ON p.usuario_id = u.id\nWHERE p.id IS NULL;`
      },
      {
        title: 'Total por usuário',
        description: 'Calcula quanto cada usuário já gastou.',
        code: `SELECT\n  u.nome,\n  COALESCE(SUM(p.valor), 0) AS total\nFROM usuarios u\nLEFT JOIN pedidos p ON p.usuario_id = u.id\nGROUP BY u.id, u.nome\nORDER BY total DESC;`
      },
      {
        title: 'Busca com várias condições',
        description: 'Consulta mais próxima de uma tela real de sistema.',
        code: `SELECT id, nome, email\nFROM usuarios\nWHERE ativo = true\n  AND nome ILIKE '%maicon%'\n  AND cidade IN ('Curitiba', 'Londrina')\nORDER BY nome ASC\nLIMIT 20;`
      }
    ]
  }
];

export const sidebarLinks = sqlLibrary.map((section) => ({
  id: section.id,
  label: section.title
}));
