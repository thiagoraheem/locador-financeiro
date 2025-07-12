
# Módulo de Conciliação Bancária

## Objetivo
Implementar um sistema completo de conciliação bancária com importação de arquivos OFX e comparação automática entre lançamentos do sistema e extratos bancários.

## Estrutura do Módulo

### 1. Novas Tabelas

#### Extratos Bancários
```sql
-- Tabela para armazenar extratos importados
CREATE TABLE bank_statements (
  id SERIAL PRIMARY KEY,
  bank_account_id INTEGER REFERENCES bank_accounts(id),
  statement_date DATE NOT NULL,
  opening_balance DECIMAL(15,2) NOT NULL,
  closing_balance DECIMAL(15,2) NOT NULL,
  total_credits DECIMAL(15,2) DEFAULT 0,
  total_debits DECIMAL(15,2) DEFAULT 0,
  file_name VARCHAR(255),
  file_hash VARCHAR(64) UNIQUE, -- Para evitar duplicação
  import_date TIMESTAMP DEFAULT NOW(),
  status VARCHAR(20) DEFAULT 'imported', -- imported, processed, reconciled
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabela para movimentações do extrato
CREATE TABLE bank_statement_transactions (
  id SERIAL PRIMARY KEY,
  bank_statement_id INTEGER REFERENCES bank_statements(id),
  transaction_date DATE NOT NULL,
  value_date DATE,
  amount DECIMAL(15,2) NOT NULL,
  transaction_type VARCHAR(10) NOT NULL, -- CREDIT, DEBIT
  description TEXT NOT NULL,
  bank_reference VARCHAR(100),
  memo TEXT,
  check_number VARCHAR(20),
  payee_name VARCHAR(255),
  category_hint VARCHAR(100),
  is_reconciled BOOLEAN DEFAULT FALSE,
  reconciled_transaction_id INTEGER REFERENCES financial_transactions(id),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabela para controle de conciliação
CREATE TABLE bank_reconciliation (
  id SERIAL PRIMARY KEY,
  bank_account_id INTEGER REFERENCES bank_accounts(id),
  statement_id INTEGER REFERENCES bank_statements(id),
  reconciliation_date DATE NOT NULL,
  system_balance DECIMAL(15,2) NOT NULL,
  bank_balance DECIMAL(15,2) NOT NULL,
  difference DECIMAL(15,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending', -- pending, partial, complete
  reconciled_transactions INTEGER DEFAULT 0,
  unreconciled_transactions INTEGER DEFAULT 0,
  notes TEXT,
  created_by INTEGER, -- user_id quando implementar auth
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabela para histórico de conciliação
CREATE TABLE reconciliation_history (
  id SERIAL PRIMARY KEY,
  reconciliation_id INTEGER REFERENCES bank_reconciliation(id),
  action VARCHAR(50) NOT NULL, -- match, unmatch, manual_entry
  system_transaction_id INTEGER REFERENCES financial_transactions(id),
  bank_transaction_id INTEGER REFERENCES bank_statement_transactions(id),
  match_confidence DECIMAL(3,2), -- 0.00 a 1.00
  match_criteria JSONB, -- critérios usados para match
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 2. Estrutura de Arquivos

```
server/
├── services/
│   ├── banking/
│   │   ├── ofx-parser.ts         # Parser de arquivos OFX
│   │   ├── statement-importer.ts # Importador de extratos
│   │   ├── reconciliation.ts     # Lógica de conciliação
│   │   └── match-engine.ts       # Engine de matching
│   └── file-upload.ts            # Upload de arquivos
├── routes/
│   └── banking.ts                # Rotas para banking
└── types/
    └── banking.ts                # Tipos para banking

client/src/
├── pages/
│   ├── conciliacao-bancaria.tsx  # Página principal
│   ├── importar-extrato.tsx      # Importação de OFX
│   └── reconciliar-conta.tsx     # Processo de conciliação
├── components/
│   ├── banking/
│   │   ├── StatementUpload.tsx   # Upload de arquivos
│   │   ├── TransactionMatcher.tsx # Matching de transações
│   │   ├── ReconciliationSummary.tsx # Resumo da conciliação
│   │   └── BankStatementTable.tsx # Tabela de movimentações
│   └── ui/
│       ├── FileDropzone.tsx      # Dropzone para arquivos
│       └── MatchingCard.tsx      # Card para matching
```

### 3. Importação de Arquivos OFX

#### Parser OFX
```typescript
interface OFXTransaction {
  transactionId: string;
  date: Date;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
  description: string;
  memo?: string;
  checkNumber?: string;
  payee?: string;
}

interface OFXStatement {
  accountId: string;
  bankId: string;
  statementDate: Date;
  startDate: Date;
  endDate: Date;
  openingBalance: number;
  closingBalance: number;
  transactions: OFXTransaction[];
}

class OFXParser {
  parse(ofxContent: string): OFXStatement {
    // Implementar parsing do formato OFX
    // Suportar tanto OFX 1.0 (SGML) quanto 2.0 (XML)
  }
}
```

#### Importador de Extratos
```typescript
class StatementImporter {
  async importOFXFile(
    file: File, 
    bankAccountId: number
  ): Promise<BankStatement> {
    // 1. Validar arquivo
    // 2. Fazer parsing OFX
    // 3. Verificar duplicação (hash)
    // 4. Inserir no banco
    // 5. Retornar statement criado
  }
  
  async validateFile(file: File): Promise<boolean> {
    // Validar formato e estrutura
  }
  
  async checkDuplicate(fileHash: string): Promise<boolean> {
    // Verificar se já foi importado
  }
}
```

### 4. Engine de Matching

#### Algoritmo de Matching
```typescript
interface MatchCriteria {
  dateRange: number; // dias de diferença aceitos
  amountTolerance: number; // percentual de tolerância
  descriptionSimilarity: number; // threshold de similaridade
  exactMatch: boolean; // apenas matches exatos
}

interface MatchResult {
  systemTransaction: FinancialTransaction;
  bankTransaction: BankStatementTransaction;
  confidence: number; // 0.00 a 1.00
  matchedBy: string[]; // critérios que fizeram match
}

class MatchEngine {
  async findMatches(
    systemTransactions: FinancialTransaction[],
    bankTransactions: BankStatementTransaction[],
    criteria: MatchCriteria
  ): Promise<MatchResult[]> {
    // Implementar lógica de matching
  }
  
  private calculateDateMatch(date1: Date, date2: Date, tolerance: number): number {
    // Calcular similaridade de datas
  }
  
  private calculateAmountMatch(amount1: number, amount2: number, tolerance: number): number {
    // Calcular similaridade de valores
  }
  
  private calculateDescriptionMatch(desc1: string, desc2: string): number {
    // Usar algoritmo de Levenshtein ou similar
  }
}
```

### 5. Interface de Usuário

#### Página Principal - Conciliação Bancária
```typescript
export default function ConciliacaoBancaria() {
  const [selectedAccount, setSelectedAccount] = useState<number>();
  const [reconciliationPeriod, setReconciliationPeriod] = useState<{
    startDate: Date;
    endDate: Date;
  }>();
  
  // Layout mobile-first
  return (
    <div className="space-y-6">
      {/* Header com seleção de conta */}
      <Card>
        <CardHeader>
          <CardTitle>Conciliação Bancária</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <AccountSelect 
              value={selectedAccount}
              onChange={setSelectedAccount}
            />
            <DateRangePicker
              value={reconciliationPeriod}
              onChange={setReconciliationPeriod}
            />
            <Button onClick={startReconciliation}>
              Iniciar Conciliação
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {/* Resumo da situação */}
      <ReconciliationSummary />
      
      {/* Ações rápidas */}
      <QuickActions />
      
      {/* Histórico de conciliações */}
      <ReconciliationHistory />
    </div>
  );
}
```

#### Componente de Upload
```typescript
export function StatementUpload({ onFileUploaded }: { onFileUploaded: (statement: BankStatement) => void }) {
  const [uploading, setUploading] = useState(false);
  
  const handleFileUpload = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('bankAccountId', selectedAccount.toString());
      
      const response = await fetch('/api/banking/import-statement', {
        method: 'POST',
        body: formData
      });
      
      const statement = await response.json();
      onFileUploaded(statement);
    } finally {
      setUploading(false);
    }
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Importar Extrato Bancário</CardTitle>
      </CardHeader>
      <CardContent>
        <FileDropzone
          accept=".ofx,.qfx"
          onFileSelect={handleFileUpload}
          loading={uploading}
        />
      </CardContent>
    </Card>
  );
}
```

#### Componente de Matching
```typescript
export function TransactionMatcher({ 
  systemTransactions, 
  bankTransactions,
  onMatch 
}: TransactionMatcherProps) {
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<MatchResult>();
  
  // Layout com drag & drop para mobile
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Transações do sistema */}
      <Card>
        <CardHeader>
          <CardTitle>Lançamentos do Sistema</CardTitle>
        </CardHeader>
        <CardContent>
          <TransactionList
            transactions={systemTransactions}
            onDragStart={handleDragStart}
            highlightMatches={matches}
          />
        </CardContent>
      </Card>
      
      {/* Transações do banco */}
      <Card>
        <CardHeader>
          <CardTitle>Extrato Bancário</CardTitle>
        </CardHeader>
        <CardContent>
          <TransactionList
            transactions={bankTransactions}
            onDrop={handleDrop}
            highlightMatches={matches}
          />
        </CardContent>
      </Card>
    </div>
  );
}
```

### 6. APIs e Endpoints

#### Rotas para Banking
```typescript
// Importar extrato
app.post('/api/banking/import-statement', upload.single('file'), async (req, res) => {
  const file = req.file;
  const bankAccountId = parseInt(req.body.bankAccountId);
  
  try {
    const statement = await statementImporter.importOFXFile(file, bankAccountId);
    res.json(statement);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Iniciar conciliação
app.post('/api/banking/start-reconciliation', async (req, res) => {
  const { bankAccountId, startDate, endDate } = req.body;
  
  try {
    const reconciliation = await reconciliationService.startReconciliation(
      bankAccountId, 
      startDate, 
      endDate
    );
    res.json(reconciliation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Encontrar matches automáticos
app.post('/api/banking/find-matches', async (req, res) => {
  const { reconciliationId, criteria } = req.body;
  
  try {
    const matches = await matchEngine.findMatches(reconciliationId, criteria);
    res.json(matches);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Confirmar match manual
app.post('/api/banking/confirm-match', async (req, res) => {
  const { systemTransactionId, bankTransactionId } = req.body;
  
  try {
    await reconciliationService.confirmMatch(systemTransactionId, bankTransactionId);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### 7. Funcionalidades Avançadas

#### Regras de Matching Automático
```typescript
interface AutoMatchRule {
  name: string;
  criteria: {
    dateRange: number;
    amountTolerance: number;
    descriptionKeywords: string[];
    payeeMatching: boolean;
  };
  isActive: boolean;
  priority: number;
}

class AutoMatchRules {
  static defaultRules: AutoMatchRule[] = [
    {
      name: 'Match Exato',
      criteria: {
        dateRange: 0,
        amountTolerance: 0,
        descriptionKeywords: [],
        payeeMatching: true
      },
      isActive: true,
      priority: 1
    },
    {
      name: 'Match por Valor e Data',
      criteria: {
        dateRange: 3,
        amountTolerance: 0,
        descriptionKeywords: [],
        payeeMatching: false
      },
      isActive: true,
      priority: 2
    }
  ];
}
```

#### Relatórios de Conciliação
```typescript
interface ReconciliationReport {
  period: { startDate: Date; endDate: Date };
  accountInfo: BankAccount;
  summary: {
    systemBalance: number;
    bankBalance: number;
    difference: number;
    reconciledCount: number;
    unreconciledCount: number;
  };
  unreconciledTransactions: {
    systemOnly: FinancialTransaction[];
    bankOnly: BankStatementTransaction[];
  };
  matchingStats: {
    automaticMatches: number;
    manualMatches: number;
    averageConfidence: number;
  };
}
```

### 8. Otimizações Mobile

#### Gestos e Interações
- **Swipe left/right**: navegar entre transações
- **Long press**: selecionar transação
- **Drag & drop**: fazer matching (com fallback para botões)
- **Pull to refresh**: atualizar dados

#### Layout Responsivo
- **Mobile**: Lista stackada com cards expansíveis
- **Tablet**: Duas colunas lado a lado
- **Desktop**: Três colunas (sistema, matches, banco)

#### Performance
- **Virtualização** para listas grandes
- **Lazy loading** para histórico
- **Debounced search** para filtros
- **Caching** de matches calculados

### 9. Validações e Segurança

#### Validação de Arquivos
```typescript
const validateOFXFile = (file: File): ValidationResult => {
  // Verificar tamanho (max 10MB)
  if (file.size > 10 * 1024 * 1024) {
    return { valid: false, error: 'Arquivo muito grande' };
  }
  
  // Verificar extensão
  const allowedExtensions = ['.ofx', '.qfx'];
  const extension = file.name.toLowerCase().substr(file.name.lastIndexOf('.'));
  if (!allowedExtensions.includes(extension)) {
    return { valid: false, error: 'Formato não suportado' };
  }
  
  return { valid: true };
};
```

#### Auditoria
- **Log de importações** (quem, quando, qual arquivo)
- **Histórico de matches** (critérios, confiança)
- **Controle de alterações** (quem desfez matches)
- **Backup automático** antes de grandes alterações

### 10. Implementação Faseada

#### Fase 1: Estrutura Base
- [ ] Criar tabelas de extrato e conciliação
- [ ] Implementar upload de arquivos
- [ ] Parser básico de OFX
- [ ] Interface de importação

#### Fase 2: Matching Manual
- [ ] Interface de matching
- [ ] Drag & drop ou seleção manual
- [ ] Confirmação de matches
- [ ] Desfazer matches

#### Fase 3: Matching Automático
- [ ] Engine de matching
- [ ] Regras configuráveis
- [ ] Sugestões de matches
- [ ] Batch processing

#### Fase 4: Relatórios e Auditoria
- [ ] Relatórios de conciliação
- [ ] Histórico e auditoria
- [ ] Exportação de dados
- [ ] Dashboard de status

Esta estrutura fornece um módulo completo de conciliação bancária com foco em usabilidade móvel e funcionalidade desktop.
