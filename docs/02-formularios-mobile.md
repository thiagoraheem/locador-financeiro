
# Formulários Mobile-First - Sistema Financeiro

## Objetivo
Criar interfaces fluídas e práticas para alimentar dados financeiros, priorizando a experiência mobile sem comprometer a funcionalidade desktop.

## Princípios de Design Mobile-First

### 1. Hierarquia Visual
- **Títulos grandes** e legíveis (min 18px)
- **Espaçamento generoso** entre elementos (min 16px)
- **Contraste alto** para legibilidade
- **Ícones significativos** acompanhando textos

### 2. Interação Touch-Friendly
- **Botões mínimos** de 44px de altura
- **Campos de input** com padding adequado
- **Áreas de toque** não sobrepostas
- **Feedback visual** imediato

### 3. Navegação Simplificada
- **Máximo 3 níveis** de navegação
- **Breadcrumbs** visíveis
- **Botões de ação** fixos na parte inferior
- **Swipe gestures** para navegação

## Estrutura de Formulários

### 1. Lançamento de Transação Financeira
```typescript
// Estrutura do formulário
interface TransactionForm {
  companyId: number;
  type: 'income' | 'expense' | 'transfer';
  description: string;
  amount: number;
  categoryId: number;
  accountId: number;
  payeeId?: number;
  paymentMethodId: number;
  transactionDate: Date;
  dueDate?: Date;
  notes?: string;
  attachments?: File[];
}
```

#### Layout Mobile (Stepper)
```
Passo 1: Tipo e Valor
├── Tipo da transação (botões grandes)
├── Valor (teclado numérico)
└── Data (date picker)

Passo 2: Categorização
├── Categoria (select com busca)
├── Conta bancária (select)
└── Favorecido (opcional)

Passo 3: Detalhes
├── Descrição (text area)
├── Forma de pagamento
├── Data de vencimento
└── Observações

Passo 4: Confirmação
├── Resumo da transação
├── Anexos (opcional)
└── Botões de ação
```

#### Layout Desktop (Formulário único)
```
┌─────────────────┬─────────────────┐
│ Tipo/Valor      │ Categorização   │
├─────────────────┼─────────────────┤
│ Detalhes        │ Anexos          │
└─────────────────┴─────────────────┘
│ Botões de ação (centralizado)     │
└───────────────────────────────────┘
```

### 2. Cadastro de Empresa
```typescript
interface CompanyForm {
  name: string;
  tradeName?: string;
  cnpj?: string;
  email?: string;
  phone?: string;
  address?: string;
  isDefault: boolean;
}
```

#### Layout Mobile (Accordion)
```
Seção 1: Informações Básicas
├── Nome da empresa
├── Nome fantasia
└── CNPJ

Seção 2: Contato
├── Email
├── Telefone
└── Endereço

Seção 3: Configurações
├── Empresa padrão
└── Status ativo
```

### 3. Conta Bancária
```typescript
interface BankAccountForm {
  companyId: number;
  bankCode: string;
  bankName: string;
  agency: string;
  accountNumber: string;
  accountName: string;
  balance: number;
  isDefault: boolean;
}
```

#### Layout Mobile (Tabs)
```
Tab 1: Banco
├── Código do banco (busca)
├── Nome do banco
└── Agência

Tab 2: Conta
├── Número da conta
├── Nome da conta
└── Saldo inicial

Tab 3: Configurações
├── Conta padrão
└── Status ativo
```

## Componentes Reutilizáveis

### 1. Campo de Valor Monetário
```typescript
interface MoneyInputProps {
  value: number;
  onChange: (value: number) => void;
  currency?: string;
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
}
```

### 2. Seletor de Data
```typescript
interface DatePickerProps {
  value?: Date;
  onChange: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  placeholder?: string;
  showTime?: boolean;
}
```

### 3. Seletor de Categoria
```typescript
interface CategorySelectProps {
  value?: number;
  onChange: (categoryId: number) => void;
  type?: 'income' | 'expense' | 'all';
  allowCreate?: boolean;
  placeholder?: string;
}
```

### 4. Upload de Arquivos
```typescript
interface FileUploadProps {
  onFileSelect: (files: File[]) => void;
  accept?: string;
  maxSize?: number;
  maxFiles?: number;
  showPreview?: boolean;
}
```

## Validação de Formulários

### 1. Validação em Tempo Real
```typescript
const transactionSchema = z.object({
  type: z.enum(['income', 'expense', 'transfer']),
  amount: z.number().min(0.01, 'Valor deve ser maior que zero'),
  description: z.string().min(3, 'Descrição muito curta'),
  categoryId: z.number().min(1, 'Categoria obrigatória'),
  accountId: z.number().min(1, 'Conta obrigatória'),
  transactionDate: z.date(),
});
```

### 2. Feedback Visual
- **Estados**: default, focused, error, success
- **Cores**: vermelho (erro), verde (sucesso), azul (foco)
- **Animações**: smooth transitions (300ms)
- **Mensagens**: claras e específicas

## Otimizações Mobile

### 1. Teclado Virtual
```typescript
// Configuração de input types
<input 
  type="number" 
  inputMode="decimal" 
  pattern="[0-9]*"
  placeholder="0,00"
/>

<input 
  type="email" 
  inputMode="email"
  autoComplete="email"
/>

<input 
  type="tel" 
  inputMode="tel"
  autoComplete="tel"
/>
```

### 2. Gestos de Navegação
- **Swipe left/right**: próximo/anterior passo
- **Pull down**: refresh de dados
- **Long press**: ações de contexto
- **Pinch to zoom**: em gráficos e relatórios

### 3. Armazenamento Local
```typescript
// Salvar rascunhos automaticamente
const saveDraft = useCallback(
  debounce((formData: TransactionForm) => {
    localStorage.setItem('transaction-draft', JSON.stringify(formData));
  }, 1000),
  []
);

// Recuperar rascunhos
const loadDraft = useCallback(() => {
  const draft = localStorage.getItem('transaction-draft');
  return draft ? JSON.parse(draft) : null;
}, []);
```

## Acessibilidade

### 1. Navegação por Teclado
- **Tab order** lógico
- **Focus indicators** visíveis
- **Skip links** para navegação rápida
- **Keyboard shortcuts** para ações frequentes

### 2. Screen Readers
- **Labels** descritivos
- **ARIA attributes** apropriados
- **Landmarks** para navegação
- **Live regions** para feedback

### 3. Contraste e Legibilidade
- **Contraste mínimo** 4.5:1
- **Texto responsivo** (min 16px mobile)
- **Espaçamento** adequado
- **Cores** não como único indicador

## Testes e Validação

### 1. Testes de Usabilidade
- **Tempo de preenchimento** de formulários
- **Taxa de abandono** por passo
- **Erros de validação** mais comuns
- **Satisfação do usuário** (NPS)

### 2. Testes de Performance
- **Tempo de carregamento** < 3s
- **Responsividade** em diferentes dispositivos
- **Uso de banda** otimizado
- **Bateria** preservada

### 3. Testes de Acessibilidade
- **WCAG 2.1 AA** compliance
- **Testes com screen readers**
- **Navegação por teclado**
- **Teste de contraste**

## Implementação Técnica

### 1. Tecnologias
- **React Hook Form** para gerenciamento de estado
- **Zod** para validação
- **Framer Motion** para animações
- **React Query** para cache de dados

### 2. Estrutura de Arquivos
```
components/
├── forms/
│   ├── TransactionForm/
│   │   ├── index.tsx
│   │   ├── Steps/
│   │   │   ├── TypeAndAmount.tsx
│   │   │   ├── Categorization.tsx
│   │   │   ├── Details.tsx
│   │   │   └── Confirmation.tsx
│   │   └── hooks/
│   │       └── useTransactionForm.ts
│   ├── CompanyForm/
│   └── BankAccountForm/
└── ui/
    ├── MoneyInput/
    ├── DatePicker/
    ├── CategorySelect/
    └── FileUpload/
```

### 3. Hooks Personalizados
```typescript
// Hook para formulários multi-step
const useMultiStepForm = <T>(steps: FormStep<T>[], initialData?: T) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<T>(initialData || {});
  
  const nextStep = useCallback(() => {
    setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  }, [steps.length]);
  
  const prevStep = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  }, []);
  
  return {
    currentStep,
    formData,
    nextStep,
    prevStep,
    updateFormData: setFormData,
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === steps.length - 1
  };
};
```

Esta estrutura garante que todos os formulários sejam otimizados para mobile, mantendo a funcionalidade completa no desktop.
