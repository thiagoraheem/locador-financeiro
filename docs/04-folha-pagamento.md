
# Módulo de Folha de Pagamento

## Objetivo
Implementar um sistema completo de controle de folha de pagamento por funcionários, com relatórios de pagamentos e controle de saldos a pagar.

## Estrutura do Módulo

### 1. Novas Tabelas

#### Funcionários
```sql
-- Tabela de funcionários (extensão da tabela payees)
CREATE TABLE employees (
  id SERIAL PRIMARY KEY,
  payee_id INTEGER REFERENCES payees(id), -- Link com favorecidos
  company_id INTEGER REFERENCES companies(id),
  employee_code VARCHAR(20) UNIQUE,
  admission_date DATE NOT NULL,
  termination_date DATE,
  job_title VARCHAR(100),
  department VARCHAR(100),
  cost_center_id INTEGER REFERENCES cost_centers(id),
  base_salary DECIMAL(10,2) NOT NULL,
  salary_type VARCHAR(20) DEFAULT 'monthly', -- monthly, hourly, commission
  work_schedule VARCHAR(50), -- full-time, part-time, etc
  payment_frequency VARCHAR(20) DEFAULT 'monthly', -- weekly, biweekly, monthly
  bank_account_id INTEGER REFERENCES bank_accounts(id),
  pis_pasep VARCHAR(20),
  ctps_number VARCHAR(20),
  ctps_series VARCHAR(10),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabela de tipos de eventos da folha
CREATE TABLE payroll_event_types (
  id SERIAL PRIMARY KEY,
  code VARCHAR(10) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  category VARCHAR(30) NOT NULL, -- earning, deduction, information
  calculation_type VARCHAR(20) NOT NULL, -- fixed, percentage, formula
  is_taxable BOOLEAN DEFAULT TRUE,
  affects_inss BOOLEAN DEFAULT TRUE,
  affects_irpf BOOLEAN DEFAULT TRUE,
  affects_fgts BOOLEAN DEFAULT TRUE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabela de folhas de pagamento
CREATE TABLE payrolls (
  id SERIAL PRIMARY KEY,
  company_id INTEGER REFERENCES companies(id),
  reference_month INTEGER NOT NULL, -- 1-12
  reference_year INTEGER NOT NULL,
  payroll_type VARCHAR(20) DEFAULT 'monthly', -- monthly, 13th_salary, vacation, etc
  status VARCHAR(20) DEFAULT 'draft', -- draft, calculated, approved, paid
  calculation_date TIMESTAMP,
  approval_date TIMESTAMP,
  payment_date TIMESTAMP,
  total_gross_amount DECIMAL(15,2) DEFAULT 0,
  total_deductions DECIMAL(15,2) DEFAULT 0,
  total_net_amount DECIMAL(15,2) DEFAULT 0,
  total_employer_charges DECIMAL(15,2) DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(company_id, reference_month, reference_year, payroll_type)
);

-- Tabela de eventos por funcionário na folha
CREATE TABLE payroll_events (
  id SERIAL PRIMARY KEY,
  payroll_id INTEGER REFERENCES payrolls(id),
  employee_id INTEGER REFERENCES employees(id),
  event_type_id INTEGER REFERENCES payroll_event_types(id),
  quantity DECIMAL(10,4) DEFAULT 1, -- horas, dias, percentual
  unit_value DECIMAL(10,2) DEFAULT 0,
  calculated_value DECIMAL(10,2) NOT NULL,
  reference_value DECIMAL(10,2), -- valor base para cálculos
  is_manual BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabela de recibo de pagamento
CREATE TABLE payroll_receipts (
  id SERIAL PRIMARY KEY,
  payroll_id INTEGER REFERENCES payrolls(id),
  employee_id INTEGER REFERENCES employees(id),
  receipt_number VARCHAR(50) UNIQUE,
  gross_amount DECIMAL(10,2) NOT NULL,
  total_deductions DECIMAL(10,2) DEFAULT 0,
  net_amount DECIMAL(10,2) NOT NULL,
  inss_amount DECIMAL(10,2) DEFAULT 0,
  irpf_amount DECIMAL(10,2) DEFAULT 0,
  fgts_amount DECIMAL(10,2) DEFAULT 0,
  other_deductions DECIMAL(10,2) DEFAULT 0,
  financial_transaction_id INTEGER REFERENCES financial_transactions(id),
  generated_at TIMESTAMP DEFAULT NOW()
);

-- Tabela de adiantamentos/empréstimos
CREATE TABLE employee_advances (
  id SERIAL PRIMARY KEY,
  employee_id INTEGER REFERENCES employees(id),
  amount DECIMAL(10,2) NOT NULL,
  advance_date DATE NOT NULL,
  description TEXT,
  installments INTEGER DEFAULT 1,
  installment_amount DECIMAL(10,2),
  paid_installments INTEGER DEFAULT 0,
  remaining_balance DECIMAL(10,2),
  status VARCHAR(20) DEFAULT 'active', -- active, paid, cancelled
  financial_transaction_id INTEGER REFERENCES financial_transactions(id),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabela de descontos de adiantamentos
CREATE TABLE advance_deductions (
  id SERIAL PRIMARY KEY,
  advance_id INTEGER REFERENCES employee_advances(id),
  payroll_id INTEGER REFERENCES payrolls(id),
  employee_id INTEGER REFERENCES employees(id),
  deduction_amount DECIMAL(10,2) NOT NULL,
  installment_number INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 2. Estrutura de Arquivos

```
server/
├── services/
│   ├── payroll/
│   │   ├── payroll-calculator.ts    # Calculadora de folha
│   │   ├── payroll-generator.ts     # Gerador de folhas
│   │   ├── tax-calculator.ts        # Cálculo de impostos
│   │   └── receipt-generator.ts     # Gerador de recibos
│   └── employees/
│       ├── employee-service.ts      # Serviços de funcionários
│       └── advance-service.ts       # Serviços de adiantamentos
├── routes/
│   ├── payroll.ts                   # Rotas de folha
│   └── employees.ts                 # Rotas de funcionários
└── types/
    └── payroll.ts                   # Tipos para folha

client/src/
├── pages/
│   ├── funcionarios.tsx             # Cadastro de funcionários
│   ├── folha-pagamento.tsx          # Folha de pagamento
│   ├── calcular-folha.tsx           # Cálculo da folha
│   ├── recibos-pagamento.tsx        # Recibos de pagamento
│   └── adiantamentos.tsx            # Adiantamentos
├── components/
│   ├── payroll/
│   │   ├── PayrollCalculator.tsx    # Calculadora
│   │   ├── PayrollSummary.tsx       # Resumo da folha
│   │   ├── EmployeePayslip.tsx      # Holerite
│   │   └── PayrollReports.tsx       # Relatórios
│   ├── employees/
│   │   ├── EmployeeForm.tsx         # Formulário de funcionário
│   │   ├── EmployeeList.tsx         # Lista de funcionários
│   │   └── AdvanceForm.tsx          # Formulário de adiantamento
│   └── ui/
│       ├── PayrollTable.tsx         # Tabela de folha
│       └── SalaryInput.tsx          # Input de salário
```

### 3. Tipos e Interfaces

```typescript
// Tipos principais
interface Employee {
  id: number;
  payeeId: number;
  companyId: number;
  employeeCode: string;
  admissionDate: Date;
  terminationDate?: Date;
  jobTitle: string;
  department: string;
  costCenterId?: number;
  baseSalary: number;
  salaryType: 'monthly' | 'hourly' | 'commission';
  workSchedule: string;
  paymentFrequency: 'weekly' | 'biweekly' | 'monthly';
  bankAccountId?: number;
  isActive: boolean;
  // Relacionamentos
  payee?: Payee;
  company?: Company;
  costCenter?: CostCenter;
}

interface PayrollEventType {
  id: number;
  code: string;
  name: string;
  description?: string;
  category: 'earning' | 'deduction' | 'information';
  calculationType: 'fixed' | 'percentage' | 'formula';
  isTaxable: boolean;
  affectsInss: boolean;
  affectsIrpf: boolean;
  affectsFgts: boolean;
  isActive: boolean;
}

interface Payroll {
  id: number;
  companyId: number;
  referenceMonth: number;
  referenceYear: number;
  payrollType: 'monthly' | '13th_salary' | 'vacation' | 'termination';
  status: 'draft' | 'calculated' | 'approved' | 'paid';
  calculationDate?: Date;
  approvalDate?: Date;
  paymentDate?: Date;
  totalGrossAmount: number;
  totalDeductions: number;
  totalNetAmount: number;
  totalEmployerCharges: number;
  notes?: string;
  // Relacionamentos
  company?: Company;
  events?: PayrollEvent[];
  receipts?: PayrollReceipt[];
}

interface PayrollEvent {
  id: number;
  payrollId: number;
  employeeId: number;
  eventTypeId: number;
  quantity: number;
  unitValue: number;
  calculatedValue: number;
  referenceValue?: number;
  isManual: boolean;
  notes?: string;
  // Relacionamentos
  employee?: Employee;
  eventType?: PayrollEventType;
}

interface PayrollReceipt {
  id: number;
  payrollId: number;
  employeeId: number;
  receiptNumber: string;
  grossAmount: number;
  totalDeductions: number;
  netAmount: number;
  inssAmount: number;
  irpfAmount: number;
  fgtsAmount: number;
  otherDeductions: number;
  financialTransactionId?: number;
  generatedAt: Date;
  // Relacionamentos
  employee?: Employee;
  payroll?: Payroll;
  events?: PayrollEvent[];
}

interface EmployeeAdvance {
  id: number;
  employeeId: number;
  amount: number;
  advanceDate: Date;
  description?: string;
  installments: number;
  installmentAmount: number;
  paidInstallments: number;
  remainingBalance: number;
  status: 'active' | 'paid' | 'cancelled';
  financialTransactionId?: number;
  // Relacionamentos
  employee?: Employee;
  deductions?: AdvanceDeduction[];
}
```

### 4. Serviços de Negócio

#### Calculadora de Folha
```typescript
class PayrollCalculator {
  async calculatePayroll(
    companyId: number,
    referenceMonth: number,
    referenceYear: number,
    employees?: number[]
  ): Promise<Payroll> {
    // 1. Buscar funcionários ativos
    const activeEmployees = await this.getActiveEmployees(companyId, employees);
    
    // 2. Criar folha de pagamento
    const payroll = await this.createPayroll(companyId, referenceMonth, referenceYear);
    
    // 3. Calcular eventos para cada funcionário
    for (const employee of activeEmployees) {
      await this.calculateEmployeeEvents(payroll.id, employee);
    }
    
    // 4. Calcular totais
    await this.calculatePayrollTotals(payroll.id);
    
    return payroll;
  }
  
  private async calculateEmployeeEvents(payrollId: number, employee: Employee): Promise<void> {
    // Calcular salário base
    await this.calculateBaseSalary(payrollId, employee);
    
    // Calcular horas extras
    await this.calculateOvertime(payrollId, employee);
    
    // Calcular adicionais
    await this.calculateAllowances(payrollId, employee);
    
    // Calcular descontos
    await this.calculateDeductions(payrollId, employee);
    
    // Calcular impostos
    await this.calculateTaxes(payrollId, employee);
  }
  
  private async calculateBaseSalary(payrollId: number, employee: Employee): Promise<void> {
    const baseSalaryEvent = await this.getEventType('001'); // Salário Base
    
    const event: Partial<PayrollEvent> = {
      payrollId,
      employeeId: employee.id,
      eventTypeId: baseSalaryEvent.id,
      quantity: 1,
      unitValue: employee.baseSalary,
      calculatedValue: employee.baseSalary,
      referenceValue: employee.baseSalary
    };
    
    await this.createPayrollEvent(event);
  }
}
```

#### Calculadora de Impostos
```typescript
class TaxCalculator {
  // Tabela INSS 2024
  private inssTable = [
    { from: 0, to: 1412.00, rate: 0.075 },
    { from: 1412.01, to: 2666.68, rate: 0.09 },
    { from: 2666.69, to: 4000.03, rate: 0.12 },
    { from: 4000.04, to: 7786.02, rate: 0.14 }
  ];
  
  // Tabela IRPF 2024
  private irpfTable = [
    { from: 0, to: 2259.20, rate: 0, deduction: 0 },
    { from: 2259.21, to: 2826.65, rate: 0.075, deduction: 169.44 },
    { from: 2826.66, to: 3751.05, rate: 0.15, deduction: 381.44 },
    { from: 3751.06, to: 4664.68, rate: 0.225, deduction: 662.77 },
    { from: 4664.69, to: Infinity, rate: 0.275, deduction: 896.00 }
  ];
  
  calculateINSS(grossSalary: number): number {
    let inss = 0;
    let remainingSalary = grossSalary;
    
    for (const bracket of this.inssTable) {
      if (remainingSalary <= 0) break;
      
      const taxableAmount = Math.min(remainingSalary, bracket.to - bracket.from);
      inss += taxableAmount * bracket.rate;
      remainingSalary -= taxableAmount;
    }
    
    return Math.min(inss, 908.85); // Teto INSS 2024
  }
  
  calculateIRPF(grossSalary: number, inssAmount: number, dependents: number = 0): number {
    const taxableIncome = grossSalary - inssAmount - (dependents * 189.59);
    
    if (taxableIncome <= 0) return 0;
    
    const bracket = this.irpfTable.find(b => taxableIncome >= b.from && taxableIncome <= b.to);
    
    if (!bracket) return 0;
    
    const irpf = (taxableIncome * bracket.rate) - bracket.deduction;
    return Math.max(irpf, 0);
  }
  
  calculateFGTS(grossSalary: number): number {
    return grossSalary * 0.08; // 8% sobre o salário bruto
  }
}
```

### 5. Interface de Usuário

#### Página de Funcionários
```typescript
export default function Funcionarios() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee>();
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // Mobile-first layout
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Funcionários</h2>
          <p className="text-text-secondary">Gerenciar cadastro de funcionários</p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Funcionário
        </Button>
      </div>
      
      {/* Filtros */}
      <EmployeeFilters />
      
      {/* Lista de funcionários */}
      <EmployeeList 
        employees={employees}
        onSelect={setSelectedEmployee}
        onEdit={setSelectedEmployee}
      />
      
      {/* Modal de formulário */}
      <EmployeeFormModal 
        employee={selectedEmployee}
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
      />
    </div>
  );
}
```

#### Componente de Folha de Pagamento
```typescript
export default function FolhaPagamento() {
  const [selectedPeriod, setSelectedPeriod] = useState<{
    month: number;
    year: number;
  }>({ month: new Date().getMonth() + 1, year: new Date().getFullYear() });
  
  const [payroll, setPayroll] = useState<Payroll>();
  const [calculating, setCalculating] = useState(false);
  
  const calculatePayroll = async () => {
    setCalculating(true);
    try {
      const result = await fetch('/api/payroll/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId: 1,
          referenceMonth: selectedPeriod.month,
          referenceYear: selectedPeriod.year
        })
      });
      
      const calculatedPayroll = await result.json();
      setPayroll(calculatedPayroll);
    } finally {
      setCalculating(false);
    }
  };
  
  return (
    <div className="space-y-6">
      {/* Período */}
      <Card>
        <CardHeader>
          <CardTitle>Período da Folha</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label>Mês</Label>
              <Select 
                value={selectedPeriod.month.toString()}
                onValueChange={(value) => setSelectedPeriod(prev => ({ ...prev, month: parseInt(value) }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 12 }, (_, i) => (
                    <SelectItem key={i + 1} value={(i + 1).toString()}>
                      {new Date(2024, i, 1).toLocaleDateString('pt-BR', { month: 'long' })}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Ano</Label>
              <Select 
                value={selectedPeriod.year.toString()}
                onValueChange={(value) => setSelectedPeriod(prev => ({ ...prev, year: parseInt(value) }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 5 }, (_, i) => (
                    <SelectItem key={2024 + i} value={(2024 + i).toString()}>
                      {2024 + i}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="md:col-span-2">
              <Label>&nbsp;</Label>
              <Button 
                onClick={calculatePayroll}
                disabled={calculating}
                className="w-full"
              >
                {calculating ? 'Calculando...' : 'Calcular Folha'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Resumo da folha */}
      {payroll && <PayrollSummary payroll={payroll} />}
      
      {/* Detalhes por funcionário */}
      {payroll && <PayrollDetails payroll={payroll} />}
    </div>
  );
}
```

#### Componente de Recibo de Pagamento
```typescript
export function PayrollReceipt({ receipt }: { receipt: PayrollReceipt }) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(amount);
  };
  
  return (
    <div className="max-w-2xl mx-auto bg-white p-6 border rounded-lg">
      {/* Cabeçalho */}
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold">RECIBO DE PAGAMENTO</h2>
        <p className="text-sm text-gray-600">
          Referência: {receipt.payroll?.referenceMonth}/{receipt.payroll?.referenceYear}
        </p>
      </div>
      
      {/* Dados do funcionário */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <Label>Funcionário</Label>
          <p className="font-medium">{receipt.employee?.payee?.name}</p>
        </div>
        <div>
          <Label>Cargo</Label>
          <p className="font-medium">{receipt.employee?.jobTitle}</p>
        </div>
      </div>
      
      {/* Proventos e descontos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <h3 className="font-semibold mb-2">Proventos</h3>
          {receipt.events?.filter(e => e.eventType?.category === 'earning').map(event => (
            <div key={event.id} className="flex justify-between">
              <span className="text-sm">{event.eventType?.name}</span>
              <span className="text-sm font-medium">{formatCurrency(event.calculatedValue)}</span>
            </div>
          ))}
        </div>
        
        <div>
          <h3 className="font-semibold mb-2">Descontos</h3>
          {receipt.events?.filter(e => e.eventType?.category === 'deduction').map(event => (
            <div key={event.id} className="flex justify-between">
              <span className="text-sm">{event.eventType?.name}</span>
              <span className="text-sm font-medium">{formatCurrency(Math.abs(event.calculatedValue))}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Totais */}
      <div className="border-t pt-4">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <Label>Total Bruto</Label>
            <p className="text-lg font-bold">{formatCurrency(receipt.grossAmount)}</p>
          </div>
          <div>
            <Label>Total Descontos</Label>
            <p className="text-lg font-bold text-red-600">{formatCurrency(receipt.totalDeductions)}</p>
          </div>
          <div>
            <Label>Líquido a Receber</Label>
            <p className="text-xl font-bold text-green-600">{formatCurrency(receipt.netAmount)}</p>
          </div>
        </div>
      </div>
      
      {/* Botões */}
      <div className="flex justify-center space-x-4 mt-6">
        <Button variant="outline" onClick={() => window.print()}>
          <Printer className="h-4 w-4 mr-2" />
          Imprimir
        </Button>
        <Button onClick={() => {/* Implementar download PDF */}}>
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
      </div>
    </div>
  );
}
```

### 6. Relatórios

#### Relatório de Folha por Período
```typescript
interface PayrollReport {
  period: { month: number; year: number };
  summary: {
    totalEmployees: number;
    totalGrossAmount: number;
    totalDeductions: number;
    totalNetAmount: number;
    totalEmployerCharges: number;
  };
  employeeDetails: {
    employee: Employee;
    grossAmount: number;
    deductions: number;
    netAmount: number;
    events: PayrollEvent[];
  }[];
  costCenterBreakdown: {
    costCenter: CostCenter;
    totalAmount: number;
    employeeCount: number;
  }[];
}
```

#### Relatório de Saldos a Pagar
```typescript
interface PayableBalanceReport {
  asOfDate: Date;
  employees: {
    employee: Employee;
    pendingAdvances: {
      advance: EmployeeAdvance;
      remainingBalance: number;
      nextInstallmentDate: Date;
    }[];
    totalBalance: number;
  }[];
  summary: {
    totalPendingAdvances: number;
    totalAmount: number;
    averageBalance: number;
  };
}
```

### 7. APIs e Endpoints

```typescript
// Calcular folha de pagamento
app.post('/api/payroll/calculate', async (req, res) => {
  const { companyId, referenceMonth, referenceYear, employees } = req.body;
  
  try {
    const payroll = await payrollCalculator.calculatePayroll(
      companyId, 
      referenceMonth, 
      referenceYear, 
      employees
    );
    res.json(payroll);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gerar recibos
app.post('/api/payroll/:id/generate-receipts', async (req, res) => {
  const payrollId = parseInt(req.params.id);
  
  try {
    const receipts = await receiptGenerator.generateReceipts(payrollId);
    res.json(receipts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Aprovar folha
app.post('/api/payroll/:id/approve', async (req, res) => {
  const payrollId = parseInt(req.params.id);
  
  try {
    await payrollService.approvePayroll(payrollId);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Criar adiantamento
app.post('/api/employees/:id/advances', async (req, res) => {
  const employeeId = parseInt(req.params.id);
  const advanceData = req.body;
  
  try {
    const advance = await advanceService.createAdvance(employeeId, advanceData);
    res.json(advance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### 8. Validações e Regras de Negócio

```typescript
const employeeValidationSchema = z.object({
  payeeId: z.number().min(1, 'Favorecido obrigatório'),
  employeeCode: z.string().min(1, 'Código do funcionário obrigatório'),
  admissionDate: z.date(),
  jobTitle: z.string().min(1, 'Cargo obrigatório'),
  department: z.string().min(1, 'Departamento obrigatório'),
  baseSalary: z.number().min(0.01, 'Salário deve ser maior que zero'),
  salaryType: z.enum(['monthly', 'hourly', 'commission']),
  paymentFrequency: z.enum(['weekly', 'biweekly', 'monthly']),
});

const payrollValidationSchema = z.object({
  companyId: z.number().min(1),
  referenceMonth: z.number().min(1).max(12),
  referenceYear: z.number().min(2020).max(2030),
  payrollType: z.enum(['monthly', '13th_salary', 'vacation', 'termination']),
});
```

### 9. Otimizações e Performance

#### Cálculo Assíncrono
```typescript
class PayrollQueue {
  private queue: Array<{ payrollId: number; status: 'pending' | 'processing' | 'completed' }> = [];
  
  async enqueueCalculation(payrollId: number): Promise<void> {
    this.queue.push({ payrollId, status: 'pending' });
    this.processQueue();
  }
  
  private async processQueue(): Promise<void> {
    const nextItem = this.queue.find(item => item.status === 'pending');
    if (!nextItem) return;
    
    nextItem.status = 'processing';
    
    try {
      await this.calculatePayroll(nextItem.payrollId);
      nextItem.status = 'completed';
    } catch (error) {
      console.error('Erro no cálculo da folha:', error);
      // Implementar retry logic
    }
  }
}
```

#### Cache de Tabelas
```typescript
class TaxTableCache {
  private static instance: TaxTableCache;
  private cache: Map<string, any> = new Map();
  
  static getInstance(): TaxTableCache {
    if (!TaxTableCache.instance) {
      TaxTableCache.instance = new TaxTableCache();
    }
    return TaxTableCache.instance;
  }
  
  async getInssTable(year: number): Promise<InssTable> {
    const cacheKey = `inss_${year}`;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }
    
    const table = await this.loadInssTable(year);
    this.cache.set(cacheKey, table);
    return table;
  }
}
```

### 10. Implementação Faseada

#### Fase 1: Estrutura Base
- [ ] Criar tabelas de funcionários e folha
- [ ] Implementar CRUD de funcionários
- [ ] Interface básica de funcionários

#### Fase 2: Cálculo da Folha
- [ ] Implementar calculadora de folha
- [ ] Criar tipos de eventos padrão
- [ ] Interface de cálculo de folha

#### Fase 3: Relatórios e Recibos
- [ ] Gerador de recibos
- [ ] Relatórios de folha
- [ ] Exportação de dados

#### Fase 4: Adiantamentos e Integrações
- [ ] Módulo de adiantamentos
- [ ] Integração com transações financeiras
- [ ] Relatórios de saldos a pagar

#### Fase 5: Otimizações
- [ ] Cálculo assíncrono
- [ ] Cache de tabelas
- [ ] Auditoria e histórico

Este módulo fornece um controle completo de folha de pagamento integrado ao sistema financeiro, com foco em usabilidade e conformidade fiscal brasileira.
