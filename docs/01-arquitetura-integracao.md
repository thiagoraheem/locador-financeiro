
# Arquitetura de Integração - Sistema Financeiro

## Objetivo
Transformar o sistema financeiro atual em um módulo independente e integrável, permitindo receber dados de sistemas externos via webhooks e fornecer APIs para consultas diretas.

## Estrutura Atual do Sistema
- **Frontend**: React + TypeScript (mobile-first responsivo)
- **Backend**: Express.js + TypeScript
- **Database**: PostgreSQL (Neon) com Drizzle ORM
- **Schema**: 8 tabelas principais (companies, financial_transactions, bank_accounts, etc.)

## Arquitetura Proposta

### 1. Camada de Integração
```
server/
├── integration/
│   ├── webhooks/
│   │   ├── handler.ts          # Receptor central de webhooks
│   │   ├── registry.ts         # Gerenciamento de webhooks registrados
│   │   ├── validators.ts       # Validação de payloads
│   │   └── types.ts           # Tipos para webhooks
│   ├── api/
│   │   ├── auth.ts            # Autenticação via API keys
│   │   ├── gateway.ts         # Gateway para APIs externas
│   │   ├── rate-limiter.ts    # Controle de taxa
│   │   └── middleware.ts      # Middlewares de integração
│   ├── events/
│   │   ├── bus.ts             # Sistema de eventos interno
│   │   ├── handlers.ts        # Handlers de eventos
│   │   ├── queue.ts           # Fila de processamento
│   │   └── types.ts           # Tipos de eventos
│   └── transformers/
│       ├── financial.ts       # Transformação de dados financeiros
│       ├── companies.ts       # Transformação de dados de empresas
│       ├── payroll.ts         # Transformação de dados de folha
│       └── banking.ts         # Transformação de dados bancários
├── middleware/
│   ├── auth.ts                # Middleware de autenticação
│   ├── validation.ts          # Validação de requests
│   ├── audit.ts               # Log de auditoria
│   └── cors.ts                # Configuração CORS
└── services/
    ├── integration.ts         # Serviço principal de integração
    ├── sync.ts                # Sincronização de dados
    ├── notification.ts        # Notificações
    └── banking.ts             # Serviços bancários
```

### 2. Novas Tabelas Necessárias

#### API Keys e Autenticação
```sql
-- Tabela para gerenciar API keys
CREATE TABLE api_keys (
  id SERIAL PRIMARY KEY,
  key_name VARCHAR(100) NOT NULL,
  key_hash VARCHAR(255) NOT NULL,
  company_id INTEGER REFERENCES companies(id),
  permissions JSONB NOT NULL DEFAULT '{}',
  is_active BOOLEAN DEFAULT TRUE,
  expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  last_used_at TIMESTAMP
);

-- Tabela para registro de webhooks
CREATE TABLE webhook_registry (
  id SERIAL PRIMARY KEY,
  company_id INTEGER REFERENCES companies(id),
  webhook_url VARCHAR(500) NOT NULL,
  event_types JSONB NOT NULL,
  secret_key VARCHAR(255) NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  last_triggered_at TIMESTAMP
);

-- Tabela para auditoria de integração
CREATE TABLE integration_audit (
  id SERIAL PRIMARY KEY,
  api_key_id INTEGER REFERENCES api_keys(id),
  endpoint VARCHAR(200) NOT NULL,
  method VARCHAR(10) NOT NULL,
  request_payload JSONB,
  response_status INTEGER,
  response_payload JSONB,
  processing_time_ms INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 3. Endpoints de Integração

#### Webhook Management
- `POST /api/webhooks/register` - Registrar webhook
- `PUT /api/webhooks/:id` - Atualizar webhook
- `DELETE /api/webhooks/:id` - Remover webhook
- `GET /api/webhooks` - Listar webhooks

#### Data Sync
- `POST /api/sync/transactions` - Sincronizar transações
- `POST /api/sync/companies` - Sincronizar empresas
- `POST /api/sync/accounts` - Sincronizar contas
- `POST /api/sync/payroll` - Sincronizar folha de pagamento

#### External API
- `GET /api/external/transactions` - Consultar transações
- `GET /api/external/balance` - Consultar saldos
- `GET /api/external/reports` - Gerar relatórios

### 4. Fluxo de Integração

#### Recebimento via Webhook
1. Sistema externo → `POST /api/webhooks/receive`
2. Validação de assinatura e payload
3. Transformação de dados
4. Enfileiramento para processamento assíncrono
5. Processamento e inserção no banco
6. Notificação de sucesso/erro

#### Consulta via API
1. Sistema externo → API endpoint
2. Validação de API key
3. Rate limiting
4. Processamento da consulta
5. Transformação da resposta
6. Log de auditoria

### 5. Configurações de Ambiente
```env
# Integração
WEBHOOK_SECRET=your-webhook-secret-key
API_KEY_SECRET=your-api-key-secret
MAX_REQUESTS_PER_MINUTE=100
INTEGRATION_QUEUE_SIZE=1000

# Banco
DATABASE_URL=your-neon-database-url
REDIS_URL=your-redis-url (opcional)

# Notificações
NOTIFICATION_EMAIL=admin@empresa.com
SLACK_WEBHOOK_URL=your-slack-webhook (opcional)
```

### 6. Responsividade e UX

#### Mobile-First Design
- Todas as telas devem ser otimizadas para dispositivos móveis
- Navegação por abas/tabs para economizar espaço
- Formulários com validação em tempo real
- Loading states e feedback visual

#### Desktop Enhancement
- Utilizar espaço adicional para dashboards mais detalhados
- Tabelas com paginação e filtros avançados
- Múltiplas colunas para melhor organização
- Shortcuts de teclado para operações frequentes

### 7. Segurança

#### API Security
- Autenticação via API keys com hash SHA-256
- Rate limiting por IP e por API key
- Validação rigorosa de payloads
- Logs de auditoria completos

#### Webhook Security
- Validação de assinatura HMAC
- Verificação de origem
- Timeout de processamento
- Retry logic com backoff exponencial

### 8. Monitoramento

#### Métricas
- Número de requests por minuto
- Tempo de resposta médio
- Taxa de erro por endpoint
- Uso de recursos (CPU, memória)

#### Alertas
- Falhas de integração
- Rate limiting atingido
- Errors 500+ consecutivos
- Webhooks com falha

### 9. Próximos Passos

1. **Implementar sistema de autenticação para APIs**
2. **Criar endpoints para webhook registration**
3. **Desenvolver transformadores de dados**
4. **Implementar sistema de eventos**
5. **Criar interfaces de monitoramento**
6. **Documentar APIs para terceiros**
7. **Implementar testes de integração**
8. **Configurar ambiente de staging**

Esta arquitetura fornece uma base sólida para transformar o sistema em um módulo independente e integrável, mantendo a responsividade e funcionalidade existentes.
