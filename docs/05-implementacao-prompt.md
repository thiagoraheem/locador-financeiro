
# Prompt de Implementação - Sistema Financeiro Integrado

## Contexto do Sistema

Você é um desenvolvedor senior responsável por implementar um sistema financeiro modular e integrável. O sistema atual é um MVP funcional com:

- **Frontend**: React + TypeScript + Tailwind + shadcn/ui
- **Backend**: Express.js + TypeScript + Drizzle ORM
- **Database**: PostgreSQL (Neon)
- **Arquitetura**: Mobile-first, responsivo

## Objetivo da Implementação

Transformar o sistema atual em um módulo independente e integrável que suporte:

1. **Integrações via API e Webhooks**
2. **Conciliação Bancária com importação OFX**
3. **Controle de Folha de Pagamento**
4. **Interfaces mobile-first fluídas**
5. **Formulários práticos para entrada de dados**

## Estrutura Atual do Sistema

```
Sistema Financeiro Atual:
├── 8 tabelas principais (companies, financial_transactions, bank_accounts, etc.)
├── Dashboard com KPIs e gráficos
├── Páginas: extratos, relatórios, transações-pendentes, etc.
├── API REST completa
└── Interface responsiva funcional
```

## Módulos a Implementar

### 1. CAMADA DE INTEGRAÇÃO

#### Arquitetura de Integração
```
server/integration/
├── webhooks/
│   ├── handler.ts          # Receptor central
│   ├── registry.ts         # Gestão de webhooks
│   └── validators.ts       # Validação de payloads
├── api/
│   ├── auth.ts            # Autenticação API keys
│   ├── gateway.ts         # Gateway de APIs
│   └── middleware.ts      # Middlewares específicos
├── events/
│   ├── bus.ts             # Sistema de eventos
│   ├── handlers.ts        # Handlers de eventos
│   └── queue.ts           # Processamento assíncrono
└── transformers/
    ├── financial.ts       # Transformação de dados
    └── banking.ts         # Transformação bancária
```

#### Novas Tabelas para Integração
```sql
-- API Keys para autenticação
CREATE TABLE api_keys (
  id SERIAL PRIMARY KEY,
  key_name VARCHAR(100) NOT NULL,
  key_hash VARCHAR(255) NOT NULL,
  company_id INTEGER REFERENCES companies(id),
  permissions JSONB NOT NULL DEFAULT '{}',
  is_active BOOLEAN DEFAULT TRUE,
  expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Registro de webhooks
CREATE TABLE webhook_registry (
  id SERIAL PRIMARY KEY,
  company_id INTEGER REFERENCES companies(id),
  webhook_url VARCHAR(500) NOT NULL,
  event_types JSONB NOT NULL,
  secret_key VARCHAR(255) NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Auditoria de integrações
CREATE TABLE integration_audit (
  id SERIAL PRIMARY KEY,
  api_key_id INTEGER REFERENCES api_keys(id),
  endpoint VARCHAR(200) NOT NULL,
  method VARCHAR(10) NOT NULL,
  request_payload JSONB,
  response_status INTEGER,
  processing_time_ms INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 2. CONCILIAÇÃO BANCÁRIA

#### Estrutura do Módulo
```
server/services/banking/
├── ofx-parser.ts          # Parser de arquivos OFX
├── statement-importer.ts  # Importação de extratos
├── reconciliation.ts      # Lógica de conciliação
└── match-engine.ts        # Engine de matching automático

client/src/pages/
├── conciliacao-bancaria.tsx
├── importar-extrato.tsx
└── reconciliar-conta.tsx
```

#### Tabelas para Conciliação
```sql
-- Extratos bancários importados
CREATE TABLE bank_statements (
  id SERIAL PRIMARY KEY,
  bank_account_id INTEGER REFERENCES bank_accounts(id),
  statement_date DATE NOT NULL,
  opening_balance DECIMAL(15,2) NOT NULL,
  closing_balance DECIMAL(15,2) NOT NULL,
  file_name VARCHAR(255),
  file_hash VARCHAR(64) UNIQUE,
  status VARCHAR(20) DEFAULT 'imported',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Transações do extrato
CREATE TABLE bank_statement_transactions (
  id SERIAL PRIMARY KEY,
  bank_statement_id INTEGER REFERENCES bank_statements(id),
  transaction_date DATE NOT NULL,
  amount DECIMAL(15,2) NOT NULL,
  description TEXT NOT NULL,
  is_reconciled BOOLEAN DEFAULT FALSE,
  reconciled_transaction_id INTEGER REFERENCES financial_transactions(id),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Controle de conciliação
CREATE TABLE bank_reconciliation (
  id SERIAL PRIMARY KEY,
  bank_account_id INTEGER REFERENCES bank_accounts(id),
  statement_id INTEGER REFERENCES bank_statements(id),
  reconciliation_date DATE NOT NULL,
  system_balance DECIMAL(15,2) NOT NULL,
  bank_balance DECIMAL(15,2) NOT NULL,
  difference DECIMAL(15,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 3. FOLHA DE PAGAMENTO

#### Estrutura do Módulo
```
server/services/payroll/
├── payroll-calculator.ts   # Calculadora de folha
├── tax-calculator.ts       # Cálculo de impostos
└── receipt-generator.ts    # Geração de recibos

client/src/pages/
├── funcionarios.tsx
├── folha-pagamento.tsx
└── recibos-pagamento.tsx
```

#### Tabelas para Folha
```sql
-- Funcionários (extensão de payees)
CREATE TABLE employees (
  id SERIAL PRIMARY KEY,
  payee_id INTEGER REFERENCES payees(id),
  company_id INTEGER REFERENCES companies(id),
  employee_code VARCHAR(20) UNIQUE,
  admission_date DATE NOT NULL,
  job_title VARCHAR(100),
  base_salary DECIMAL(10,2) NOT NULL,
  salary_type VARCHAR(20) DEFAULT 'monthly',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Folhas de pagamento
CREATE TABLE payrolls (
  id SERIAL PRIMARY KEY,
  company_id INTEGER REFERENCES companies(id),
  reference_month INTEGER NOT NULL,
  reference_year INTEGER NOT NULL,
  status VARCHAR(20) DEFAULT 'draft',
  total_gross_amount DECIMAL(15,2) DEFAULT 0,
  total_net_amount DECIMAL(15,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Eventos da folha (salários, descontos, etc.)
CREATE TABLE payroll_events (
  id SERIAL PRIMARY KEY,
  payroll_id INTEGER REFERENCES payrolls(id),
  employee_id INTEGER REFERENCES employees(id),
  event_code VARCHAR(10) NOT NULL,
  event_name VARCHAR(100) NOT NULL,
  calculated_value DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 4. FORMULÁRIOS MOBILE-FIRST

#### Princípios de Design
- **Hierarquia visual clara** (títulos grandes, espaçamento generoso)
- **Interação touch-friendly** (botões min 44px, feedback visual)
- **Navegação simplificada** (max 3 níveis, breadcrumbs)
- **Formulários em etapas** (stepper para mobile, formulário único desktop)

#### Estrutura de Formulários
```typescript
// Formulário de transação financeira
interface TransactionForm {
  type: 'income' | 'expense' | 'transfer';
  amount: number;
  description: string;
  categoryId: number;
  accountId: number;
  transactionDate: Date;
  payeeId?: number;
  notes?: string;
}

// Layout Mobile (Stepper)
// Passo 1: Tipo e Valor
// Passo 2: Categorização  
// Passo 3: Detalhes
// Passo 4: Confirmação

// Layout Desktop (Formulário único)
// Duas colunas lado a lado
```

#### Componentes Reutilizáveis
```typescript
// Campo de valor monetário
<MoneyInput 
  value={amount}
  onChange={setAmount}
  currency="BRL"
  placeholder="0,00"
/>

// Seletor de categoria
<CategorySelect 
  value={categoryId}
  onChange={setCategoryId}
  type="expense"
  allowCreate={true}
/>

// Upload de arquivos
<FileUpload 
  accept=".ofx,.qfx"
  onFileSelect={handleFileUpload}
  maxSize={10 * 1024 * 1024}
/>
```

## Implementação Técnica

### 1. Tecnologias Adicionais
- **Multer**: Upload de arquivos
- **xml2js**: Parsing de arquivos OFX
- **Bull/BullMQ**: Processamento de filas (opcional)
- **Winston**: Logging estruturado
- **Joi/Zod**: Validação robusta (já usa Zod)

### 2. Estrutura de Hooks
```typescript
// Hook para formulários multi-step
const useMultiStepForm = <T>(steps: FormStep<T>[], initialData?: T) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<T>(initialData || {});
  
  return {
    currentStep,
    formData,
    nextStep: () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1)),
    prevStep: () => setCurrentStep(prev => Math.max(prev - 1, 0)),
    updateFormData: setFormData,
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === steps.length - 1
  };
};

// Hook para upload de arquivos
const useFileUpload = (endpoint: string) => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const upload = async (file: File) => {
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    
    // Implementar upload com progress
  };
  
  return { upload, uploading, progress };
};
```

### 3. Validações e Segurança
```typescript
// Validação de API key
const validateApiKey = async (key: string): Promise<boolean> => {
  const hashedKey = crypto.createHash('sha256').update(key).digest('hex');
  const apiKey = await db.query.apiKeys.findFirst({
    where: and(
      eq(apiKeys.keyHash, hashedKey),
      eq(apiKeys.isActive, true)
    )
  });
  return !!apiKey;
};

// Validação de webhook
const validateWebhookSignature = (payload: string, signature: string, secret: string): boolean => {
  const hmac = crypto.createHmac('sha256', secret);
  hmac.update(payload);
  const calculatedSignature = hmac.digest('hex');
  return calculatedSignature === signature;
};
```

## Casos de Uso Principais

### 1. Recebimento via Webhook
```
Sistema Externo → POST /api/webhooks/receive
├── Validação de assinatura
├── Transformação de dados
├── Enfileiramento para processamento
├── Processamento assíncrono
└── Notificação de sucesso/erro
```

### 2. Importação de Extrato OFX
```
Upload de arquivo → Parsing OFX → Validação → Inserção no banco
├── Verificação de duplicação
├── Matching automático
├── Interface de conciliação manual
└── Geração de relatórios
```

### 3. Cálculo de Folha
```
Seleção de período → Busca de funcionários → Cálculo de eventos
├── Salário base
├── Horas extras
├── Descontos (INSS, IRPF)
├── Geração de recibos
└── Integração com transações financeiras
```

## Entregas Esperadas

### 1. Estrutura Base
- [ ] Tabelas de integração, conciliação e folha
- [ ] Middleware de autenticação
- [ ] Sistema de eventos básico

### 2. Formulários Mobile-First
- [ ] Componentes reutilizáveis
- [ ] Formulários multi-step
- [ ] Validação em tempo real

### 3. Conciliação Bancária
- [ ] Parser OFX
- [ ] Interface de importação
- [ ] Engine de matching
- [ ] Processo de conciliação

### 4. Folha de Pagamento
- [ ] Calculadora de folha
- [ ] Gerador de recibos
- [ ] Relatórios de pagamento
- [ ] Controle de adiantamentos

### 5. Integração
- [ ] Endpoints de API
- [ ] Sistema de webhooks
- [ ] Auditoria e logging
- [ ] Documentação de API

## Considerações Técnicas

### Performance
- **Lazy loading** para listas grandes
- **Virtualização** de tabelas
- **Debounced search** para filtros
- **Processamento assíncrono** para cálculos pesados

### Acessibilidade
- **WCAG 2.1 AA** compliance
- **Navegação por teclado**
- **Screen reader** support
- **Contraste adequado**

### Responsividade
- **Mobile-first** design
- **Touch-friendly** interfaces
- **Swipe gestures** para navegação
- **Breakpoints** bem definidos

### Segurança
- **API keys** com hash
- **Rate limiting**
- **Validação rigorosa**
- **Auditoria completa**

## Comandos para Implementação

### 1. Instalar dependências
```bash
npm install multer @types/multer xml2js @types/xml2js crypto-js winston joi express-rate-limit
```

### 2. Configurar banco de dados
```bash
# Executar migrations para novas tabelas
npm run db:migrate
```

### 3. Estrutura de desenvolvimento
```bash
# Implementar em ordem:
1. Estrutura base (tabelas + middleware)
2. Componentes de formulário
3. Conciliação bancária
4. Folha de pagamento
5. Integração e webhooks
```

---

**Este prompt fornece uma visão completa do sistema a ser implementado, com foco em funcionalidade, usabilidade mobile e arquitetura robusta. Use-o como guia para implementar cada módulo de forma incremental e consistente.**
