import {
  financialTransactions,
  companies,
  bankAccounts,
  financialCategories,
  costCenters,
  chartOfAccounts,
  paymentMethods,
  payees,
  type FinancialTransaction,
  type Company,
  type BankAccount,
  type FinancialCategory,
  type CostCenter,
  type ChartOfAccount,
  type PaymentMethod,
  type Payee,
  type DashboardKPIs,
  type TransactionReport,
  type AccountStatement,
  type InsertFinancialTransaction,
  type InsertCompany,
  type InsertBankAccount,
  type InsertFinancialCategory,
  type InsertCostCenter,
  type InsertChartOfAccount,
  type InsertPaymentMethod,
  type InsertPayee,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lte, desc, asc } from "drizzle-orm";

export interface IStorage {
  // Dashboard
  getDashboardKPIs(companyId: number, startDate: string, endDate: string): Promise<DashboardKPIs>;
  getRecentTransactions(companyId: number, limit: number): Promise<TransactionReport[]>;
  
  // Financial Transactions
  getFinancialTransactions(companyId: number, filters?: {
    startDate?: string;
    endDate?: string;
    categoryId?: number;
    accountId?: number;
    type?: string;
    status?: string;
  }): Promise<FinancialTransaction[]>;
  createFinancialTransaction(transaction: InsertFinancialTransaction): Promise<FinancialTransaction>;
  updateFinancialTransaction(id: number, transaction: Partial<InsertFinancialTransaction>): Promise<FinancialTransaction>;
  deleteFinancialTransaction(id: number): Promise<void>;
  
  // Companies
  getCompanies(): Promise<Company[]>;
  getCompany(id: number): Promise<Company | undefined>;
  createCompany(company: InsertCompany): Promise<Company>;
  
  // Bank Accounts
  getBankAccounts(companyId: number): Promise<BankAccount[]>;
  getBankAccount(id: number): Promise<BankAccount | undefined>;
  createBankAccount(account: InsertBankAccount): Promise<BankAccount>;
  
  // Financial Categories
  getFinancialCategories(companyId?: number): Promise<FinancialCategory[]>;
  getFinancialCategory(id: number): Promise<FinancialCategory | undefined>;
  createFinancialCategory(category: InsertFinancialCategory): Promise<FinancialCategory>;
  
  // Cost Centers
  getCostCenters(companyId: number): Promise<CostCenter[]>;
  getCostCenter(id: number): Promise<CostCenter | undefined>;
  createCostCenter(costCenter: InsertCostCenter): Promise<CostCenter>;
  
  // Chart of Accounts
  getChartOfAccounts(companyId: number): Promise<ChartOfAccount[]>;
  getChartOfAccount(id: number): Promise<ChartOfAccount | undefined>;
  createChartOfAccount(account: InsertChartOfAccount): Promise<ChartOfAccount>;
  
  // Payment Methods
  getPaymentMethods(): Promise<PaymentMethod[]>;
  getPaymentMethod(id: number): Promise<PaymentMethod | undefined>;
  createPaymentMethod(method: InsertPaymentMethod): Promise<PaymentMethod>;
  
  // Payees
  getPayees(): Promise<Payee[]>;
  getPayee(id: number): Promise<Payee | undefined>;
  createPayee(payee: InsertPayee): Promise<Payee>;
  
  // Reports
  getAccountStatement(accountId: number, startDate: string, endDate: string): Promise<AccountStatement>;
  getPendingTransactions(companyId: number): Promise<TransactionReport[]>;
  getDailyTransactions(companyId: number, date: string): Promise<TransactionReport[]>;
}

export class MemStorage implements IStorage {
  private financialTransactions: Map<number, FinancialTransaction> = new Map();
  private companies: Map<number, Company> = new Map();
  private bankAccounts: Map<number, BankAccount> = new Map();
  private financialCategories: Map<number, FinancialCategory> = new Map();
  private costCenters: Map<number, CostCenter> = new Map();
  private chartOfAccounts: Map<number, ChartOfAccount> = new Map();
  private paymentMethods: Map<number, PaymentMethod> = new Map();
  private payees: Map<number, Payee> = new Map();
  private currentId: number = 1;

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    // Initialize with sample data to match the LocadorContext structure
    
    // Companies
    const company1: Company = {
      id: 1,
      name: "Empresa Principal",
      tradeName: "LocadorContext Ltda",
      cnpj: "12.345.678/0001-90",
      email: "financeiro@locadorcontext.com",
      isDefault: true,
      createdAt: new Date(),
    };
    this.companies.set(1, company1);

    // Bank Accounts
    const account1: BankAccount = {
      id: 1,
      companyId: 1,
      bankCode: "001",
      bankName: "Banco do Brasil",
      agency: "1234",
      accountNumber: "56789-0",
      accountName: "Conta Corrente Principal",
      balance: "125000.00",
      isDefault: true,
      createdAt: new Date(),
    };
    
    const account2: BankAccount = {
      id: 2,
      companyId: 1,
      bankCode: "341",
      bankName: "Itaú",
      agency: "5678",
      accountNumber: "12345-6",
      accountName: "Conta Movimento",
      balance: "87500.00",
      isDefault: false,
      createdAt: new Date(),
    };
    
    this.bankAccounts.set(1, account1);
    this.bankAccounts.set(2, account2);

    // Financial Categories
    const categories: FinancialCategory[] = [
      { id: 1, name: "Receita Operacional", description: "Receitas de locação", type: "income", parentId: null, costCenterId: null, chartAccountId: null, isActive: true, createdAt: new Date() },
      { id: 2, name: "Despesa Operacional", description: "Despesas com equipamentos", type: "expense", parentId: null, costCenterId: null, chartAccountId: null, isActive: true, createdAt: new Date() },
      { id: 3, name: "Despesa Pessoal", description: "Salários e benefícios", type: "expense", parentId: null, costCenterId: null, chartAccountId: null, isActive: true, createdAt: new Date() },
      { id: 4, name: "Receita Financeira", description: "Rendimentos de aplicações", type: "income", parentId: null, costCenterId: null, chartAccountId: null, isActive: true, createdAt: new Date() },
    ];
    
    categories.forEach(cat => this.financialCategories.set(cat.id, cat));

    // Payment Methods
    const methods: PaymentMethod[] = [
      { id: 1, name: "Dinheiro", description: "Pagamento em espécie", isCash: true, isTransfer: false, isActive: true, createdAt: new Date() },
      { id: 2, name: "Transferência Bancária", description: "TED/DOC", isCash: false, isTransfer: true, isActive: true, createdAt: new Date() },
      { id: 3, name: "Boleto", description: "Boleto bancário", isCash: false, isTransfer: false, isActive: true, createdAt: new Date() },
    ];
    
    methods.forEach(method => this.paymentMethods.set(method.id, method));

    // Payees
    const payeesList: Payee[] = [
      { id: 1, name: "Cliente ABC Ltda", document: "12.345.678/0001-90", email: "contato@abc.com", phone: "(11) 99999-9999", address: "Rua A, 123", type: "customer", isActive: true, createdAt: new Date() },
      { id: 2, name: "Fornecedor XYZ", document: "98.765.432/0001-10", email: "vendas@xyz.com", phone: "(11) 88888-8888", address: "Av. B, 456", type: "supplier", isActive: true, createdAt: new Date() },
    ];
    
    payeesList.forEach(payee => this.payees.set(payee.id, payee));

    // Financial Transactions
    const transactions: FinancialTransaction[] = [
      {
        id: 1,
        companyId: 1,
        accountId: 1,
        payeeId: 1,
        categoryId: 1,
        paymentMethodId: 2,
        description: "Pagamento Aluguel Equipamento",
        amount: "15250.00",
        transactionDate: new Date("2023-12-15"),
        dueDate: new Date("2023-12-15"),
        status: "confirmed",
        type: "income",
        referenceNumber: "LOC-2023-001",
        notes: "Locação de equipamentos pesados",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        companyId: 1,
        accountId: 2,
        payeeId: 2,
        categoryId: 2,
        paymentMethodId: 2,
        description: "Pagamento Fornecedor Material",
        amount: "-8750.00",
        transactionDate: new Date("2023-12-15"),
        dueDate: new Date("2023-12-15"),
        status: "confirmed",
        type: "expense",
        referenceNumber: "PAG-2023-001",
        notes: "Compra de peças para manutenção",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 3,
        companyId: 1,
        accountId: 2,
        payeeId: 1,
        categoryId: 1,
        paymentMethodId: 3,
        description: "Recebimento Cliente - Locação",
        amount: "22400.00",
        transactionDate: new Date("2023-12-14"),
        dueDate: new Date("2023-12-20"),
        status: "pending",
        type: "income",
        referenceNumber: "REC-2023-001",
        notes: "Locação mensal de equipamentos",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    
    transactions.forEach(transaction => this.financialTransactions.set(transaction.id, transaction));

    this.currentId = 10;
  }

  async getDashboardKPIs(companyId: number, startDate: string, endDate: string): Promise<DashboardKPIs> {
    const transactions = Array.from(this.financialTransactions.values())
      .filter(t => t.companyId === companyId)
      .filter(t => {
        const transactionDate = new Date(t.transactionDate);
        return transactionDate >= new Date(startDate) && transactionDate <= new Date(endDate);
      });

    const revenue = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Math.abs(parseFloat(t.amount)), 0);

    const pending = transactions
      .filter(t => t.status === 'pending')
      .reduce((sum, t) => sum + Math.abs(parseFloat(t.amount)), 0);

    return {
      totalRevenue: revenue,
      totalExpenses: expenses,
      netProfit: revenue - expenses,
      pendingTransactions: pending,
      revenueChange: 12.5,
      expensesChange: 8.3,
      profitChange: 23.1,
      pendingChange: -5.2,
    };
  }

  async getRecentTransactions(companyId: number, limit: number): Promise<TransactionReport[]> {
    const transactions = Array.from(this.financialTransactions.values())
      .filter(t => t.companyId === companyId)
      .sort((a, b) => new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime())
      .slice(0, limit);

    return transactions.map(t => ({
      id: t.id,
      date: new Date(t.transactionDate).toLocaleDateString('pt-BR'),
      description: t.description,
      category: this.financialCategories.get(t.categoryId)?.name || 'Categoria não encontrada',
      account: this.bankAccounts.get(t.accountId!)?.accountName || 'Conta não encontrada',
      amount: parseFloat(t.amount),
      type: t.type as 'income' | 'expense',
      status: t.status,
    }));
  }

  async getFinancialTransactions(companyId: number, filters?: {
    startDate?: string;
    endDate?: string;
    categoryId?: number;
    accountId?: number;
    type?: string;
    status?: string;
  }): Promise<FinancialTransaction[]> {
    let transactions = Array.from(this.financialTransactions.values())
      .filter(t => t.companyId === companyId);

    if (filters) {
      if (filters.startDate) {
        transactions = transactions.filter(t => new Date(t.transactionDate) >= new Date(filters.startDate!));
      }
      if (filters.endDate) {
        transactions = transactions.filter(t => new Date(t.transactionDate) <= new Date(filters.endDate!));
      }
      if (filters.categoryId) {
        transactions = transactions.filter(t => t.categoryId === filters.categoryId);
      }
      if (filters.accountId) {
        transactions = transactions.filter(t => t.accountId === filters.accountId);
      }
      if (filters.type) {
        transactions = transactions.filter(t => t.type === filters.type);
      }
      if (filters.status) {
        transactions = transactions.filter(t => t.status === filters.status);
      }
    }

    return transactions.sort((a, b) => new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime());
  }

  async createFinancialTransaction(transaction: InsertFinancialTransaction): Promise<FinancialTransaction> {
    const id = this.currentId++;
    const newTransaction: FinancialTransaction = {
      id,
      companyId: transaction.companyId,
      accountId: transaction.accountId || null,
      payeeId: transaction.payeeId || null,
      categoryId: transaction.categoryId,
      paymentMethodId: transaction.paymentMethodId || null,
      description: transaction.description,
      amount: transaction.amount,
      transactionDate: transaction.transactionDate,
      dueDate: transaction.dueDate || null,
      status: transaction.status || "pending",
      type: transaction.type,
      referenceNumber: transaction.referenceNumber || null,
      notes: transaction.notes || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.financialTransactions.set(id, newTransaction);
    return newTransaction;
  }

  async updateFinancialTransaction(id: number, transaction: Partial<InsertFinancialTransaction>): Promise<FinancialTransaction> {
    const existing = this.financialTransactions.get(id);
    if (!existing) {
      throw new Error('Transaction not found');
    }
    
    const updated: FinancialTransaction = {
      ...existing,
      ...transaction,
      updatedAt: new Date(),
    };
    this.financialTransactions.set(id, updated);
    return updated;
  }

  async deleteFinancialTransaction(id: number): Promise<void> {
    if (!this.financialTransactions.has(id)) {
      throw new Error('Transaction not found');
    }
    this.financialTransactions.delete(id);
  }

  async getCompanies(): Promise<Company[]> {
    return Array.from(this.companies.values());
  }

  async getCompany(id: number): Promise<Company | undefined> {
    return this.companies.get(id);
  }

  async createCompany(company: InsertCompany): Promise<Company> {
    const id = this.currentId++;
    const newCompany: Company = {
      id,
      name: company.name,
      tradeName: company.tradeName || null,
      cnpj: company.cnpj || null,
      email: company.email || null,
      isDefault: company.isDefault || null,
      createdAt: new Date(),
    };
    this.companies.set(id, newCompany);
    return newCompany;
  }

  async getBankAccounts(companyId: number): Promise<BankAccount[]> {
    return Array.from(this.bankAccounts.values()).filter(a => a.companyId === companyId);
  }

  async getBankAccount(id: number): Promise<BankAccount | undefined> {
    return this.bankAccounts.get(id);
  }

  async createBankAccount(account: InsertBankAccount): Promise<BankAccount> {
    const id = this.currentId++;
    const newAccount: BankAccount = {
      id,
      companyId: account.companyId,
      bankCode: account.bankCode,
      bankName: account.bankName,
      agency: account.agency,
      accountNumber: account.accountNumber,
      accountName: account.accountName,
      balance: account.balance || null,
      isDefault: account.isDefault || null,
      createdAt: new Date(),
    };
    this.bankAccounts.set(id, newAccount);
    return newAccount;
  }

  async getFinancialCategories(companyId?: number): Promise<FinancialCategory[]> {
    return Array.from(this.financialCategories.values());
  }

  async getFinancialCategory(id: number): Promise<FinancialCategory | undefined> {
    return this.financialCategories.get(id);
  }

  async createFinancialCategory(category: InsertFinancialCategory): Promise<FinancialCategory> {
    const id = this.currentId++;
    const newCategory: FinancialCategory = {
      id,
      name: category.name,
      description: category.description || null,
      type: category.type,
      parentId: category.parentId || null,
      costCenterId: category.costCenterId || null,
      chartAccountId: category.chartAccountId || null,
      isActive: category.isActive || null,
      createdAt: new Date(),
    };
    this.financialCategories.set(id, newCategory);
    return newCategory;
  }

  async getCostCenters(companyId: number): Promise<CostCenter[]> {
    return Array.from(this.costCenters.values()).filter(c => c.companyId === companyId);
  }

  async getCostCenter(id: number): Promise<CostCenter | undefined> {
    return this.costCenters.get(id);
  }

  async createCostCenter(costCenter: InsertCostCenter): Promise<CostCenter> {
    const id = this.currentId++;
    const newCostCenter: CostCenter = {
      id,
      companyId: costCenter.companyId,
      name: costCenter.name,
      description: costCenter.description || null,
      parentId: costCenter.parentId || null,
      managerId: costCenter.managerId || null,
      isActive: costCenter.isActive || null,
      createdAt: new Date(),
    };
    this.costCenters.set(id, newCostCenter);
    return newCostCenter;
  }

  async getChartOfAccounts(companyId: number): Promise<ChartOfAccount[]> {
    return Array.from(this.chartOfAccounts.values()).filter(c => c.companyId === companyId);
  }

  async getChartOfAccount(id: number): Promise<ChartOfAccount | undefined> {
    return this.chartOfAccounts.get(id);
  }

  async createChartOfAccount(account: InsertChartOfAccount): Promise<ChartOfAccount> {
    const id = this.currentId++;
    const newAccount: ChartOfAccount = {
      id,
      companyId: account.companyId,
      accountCode: account.accountCode,
      accountName: account.accountName,
      accountType: account.accountType,
      parentId: account.parentId || null,
      isActive: account.isActive || null,
      isPayable: account.isPayable || null,
      createdAt: new Date(),
    };
    this.chartOfAccounts.set(id, newAccount);
    return newAccount;
  }

  async getPaymentMethods(): Promise<PaymentMethod[]> {
    return Array.from(this.paymentMethods.values());
  }

  async getPaymentMethod(id: number): Promise<PaymentMethod | undefined> {
    return this.paymentMethods.get(id);
  }

  async createPaymentMethod(method: InsertPaymentMethod): Promise<PaymentMethod> {
    const id = this.currentId++;
    const newMethod: PaymentMethod = {
      id,
      name: method.name,
      description: method.description || null,
      isCash: method.isCash || null,
      isTransfer: method.isTransfer || null,
      isActive: method.isActive || null,
      createdAt: new Date(),
    };
    this.paymentMethods.set(id, newMethod);
    return newMethod;
  }

  async getPayees(): Promise<Payee[]> {
    return Array.from(this.payees.values());
  }

  async getPayee(id: number): Promise<Payee | undefined> {
    return this.payees.get(id);
  }

  async createPayee(payee: InsertPayee): Promise<Payee> {
    const id = this.currentId++;
    const newPayee: Payee = {
      id,
      name: payee.name,
      document: payee.document || null,
      email: payee.email || null,
      phone: payee.phone || null,
      address: payee.address || null,
      type: payee.type,
      isActive: payee.isActive || null,
      createdAt: new Date(),
    };
    this.payees.set(id, newPayee);
    return newPayee;
  }

  async getAccountStatement(accountId: number, startDate: string, endDate: string): Promise<AccountStatement> {
    const account = this.bankAccounts.get(accountId);
    if (!account) {
      throw new Error('Account not found');
    }

    const transactions = Array.from(this.financialTransactions.values())
      .filter(t => t.accountId === accountId)
      .filter(t => {
        const transactionDate = new Date(t.transactionDate);
        return transactionDate >= new Date(startDate) && transactionDate <= new Date(endDate);
      })
      .sort((a, b) => new Date(a.transactionDate).getTime() - new Date(b.transactionDate).getTime());

    const transactionReports: TransactionReport[] = transactions.map(t => ({
      id: t.id,
      date: new Date(t.transactionDate).toLocaleDateString('pt-BR'),
      description: t.description,
      category: this.financialCategories.get(t.categoryId)?.name || 'Categoria não encontrada',
      account: account.accountName,
      amount: parseFloat(t.amount),
      type: t.type as 'income' | 'expense',
      status: t.status,
    }));

    const openingBalance = parseFloat(account.balance) - transactions.reduce((sum, t) => sum + parseFloat(t.amount), 0);
    const closingBalance = parseFloat(account.balance);

    return {
      accountId: account.id,
      accountName: account.accountName,
      transactions: transactionReports,
      openingBalance,
      closingBalance,
      period: {
        startDate: new Date(startDate).toLocaleDateString('pt-BR'),
        endDate: new Date(endDate).toLocaleDateString('pt-BR'),
      },
    };
  }

  async getPendingTransactions(companyId: number): Promise<TransactionReport[]> {
    const transactions = Array.from(this.financialTransactions.values())
      .filter(t => t.companyId === companyId && t.status === 'pending')
      .sort((a, b) => new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime());

    return transactions.map(t => ({
      id: t.id,
      date: new Date(t.transactionDate).toLocaleDateString('pt-BR'),
      description: t.description,
      category: this.financialCategories.get(t.categoryId)?.name || 'Categoria não encontrada',
      account: this.bankAccounts.get(t.accountId!)?.accountName || 'Conta não encontrada',
      amount: parseFloat(t.amount),
      type: t.type as 'income' | 'expense',
      status: t.status,
    }));
  }

  async getDailyTransactions(companyId: number, date: string): Promise<TransactionReport[]> {
    const targetDate = new Date(date);
    const transactions = Array.from(this.financialTransactions.values())
      .filter(t => t.companyId === companyId)
      .filter(t => {
        const transactionDate = new Date(t.transactionDate);
        return transactionDate.toDateString() === targetDate.toDateString();
      })
      .sort((a, b) => new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime());

    return transactions.map(t => ({
      id: t.id,
      date: new Date(t.transactionDate).toLocaleDateString('pt-BR'),
      description: t.description,
      category: this.financialCategories.get(t.categoryId)?.name || 'Categoria não encontrada',
      account: this.bankAccounts.get(t.accountId!)?.accountName || 'Conta não encontrada',
      amount: parseFloat(t.amount),
      type: t.type as 'income' | 'expense',
      status: t.status,
    }));
  }
}

export class DatabaseStorage implements IStorage {
  async getDashboardKPIs(companyId: number, startDate: string, endDate: string): Promise<DashboardKPIs> {
    const transactions = await db
      .select()
      .from(financialTransactions)
      .where(
        and(
          eq(financialTransactions.companyId, companyId),
          gte(financialTransactions.transactionDate, new Date(startDate)),
          lte(financialTransactions.transactionDate, new Date(endDate))
        )
      );

    const totalRevenue = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const netProfit = totalRevenue - totalExpenses;

    const pendingTransactions = transactions.filter(t => t.status === 'pending').length;

    return {
      totalRevenue,
      totalExpenses,
      netProfit,
      pendingTransactions,
      revenueChange: 5.2, // Mock data - would calculate from previous period
      expensesChange: -3.1,
      profitChange: 8.7,
      pendingChange: -2.5,
    };
  }

  async getRecentTransactions(companyId: number, limit: number): Promise<TransactionReport[]> {
    const transactions = await db
      .select({
        id: financialTransactions.id,
        description: financialTransactions.description,
        amount: financialTransactions.amount,
        type: financialTransactions.type,
        status: financialTransactions.status,
        transactionDate: financialTransactions.transactionDate,
        categoryId: financialTransactions.categoryId,
        accountId: financialTransactions.accountId,
      })
      .from(financialTransactions)
      .where(eq(financialTransactions.companyId, companyId))
      .orderBy(desc(financialTransactions.transactionDate))
      .limit(limit);

    return transactions.map(t => ({
      id: t.id,
      date: new Date(t.transactionDate).toLocaleDateString('pt-BR'),
      description: t.description,
      category: 'Categoria', // Would join with categories table
      account: 'Conta', // Would join with accounts table
      amount: parseFloat(t.amount),
      type: t.type as 'income' | 'expense',
      status: t.status,
    }));
  }

  async getFinancialTransactions(companyId: number, filters?: {
    startDate?: string;
    endDate?: string;
    categoryId?: number;
    accountId?: number;
    type?: string;
    status?: string;
  }): Promise<FinancialTransaction[]> {
    let query = db
      .select()
      .from(financialTransactions)
      .where(eq(financialTransactions.companyId, companyId));

    if (filters) {
      const conditions = [eq(financialTransactions.companyId, companyId)];
      
      if (filters.startDate) {
        conditions.push(gte(financialTransactions.transactionDate, new Date(filters.startDate)));
      }
      if (filters.endDate) {
        conditions.push(lte(financialTransactions.transactionDate, new Date(filters.endDate)));
      }
      if (filters.categoryId) {
        conditions.push(eq(financialTransactions.categoryId, filters.categoryId));
      }
      if (filters.accountId) {
        conditions.push(eq(financialTransactions.accountId, filters.accountId));
      }
      if (filters.type) {
        conditions.push(eq(financialTransactions.type, filters.type));
      }
      if (filters.status) {
        conditions.push(eq(financialTransactions.status, filters.status));
      }

      query = db.select().from(financialTransactions).where(and(...conditions));
    }

    return await query;
  }

  async createFinancialTransaction(transaction: InsertFinancialTransaction): Promise<FinancialTransaction> {
    const [result] = await db
      .insert(financialTransactions)
      .values(transaction)
      .returning();
    return result;
  }

  async updateFinancialTransaction(id: number, transaction: Partial<InsertFinancialTransaction>): Promise<FinancialTransaction> {
    const [result] = await db
      .update(financialTransactions)
      .set(transaction)
      .where(eq(financialTransactions.id, id))
      .returning();
    return result;
  }

  async deleteFinancialTransaction(id: number): Promise<void> {
    await db
      .delete(financialTransactions)
      .where(eq(financialTransactions.id, id));
  }

  async getCompanies(): Promise<Company[]> {
    return await db.select().from(companies);
  }

  async getCompany(id: number): Promise<Company | undefined> {
    const [result] = await db
      .select()
      .from(companies)
      .where(eq(companies.id, id));
    return result;
  }

  async createCompany(company: InsertCompany): Promise<Company> {
    const [result] = await db
      .insert(companies)
      .values(company)
      .returning();
    return result;
  }

  async getBankAccounts(companyId: number): Promise<BankAccount[]> {
    return await db
      .select()
      .from(bankAccounts)
      .where(eq(bankAccounts.companyId, companyId));
  }

  async getBankAccount(id: number): Promise<BankAccount | undefined> {
    const [result] = await db
      .select()
      .from(bankAccounts)
      .where(eq(bankAccounts.id, id));
    return result;
  }

  async createBankAccount(account: InsertBankAccount): Promise<BankAccount> {
    const [result] = await db
      .insert(bankAccounts)
      .values(account)
      .returning();
    return result;
  }

  async getFinancialCategories(companyId?: number): Promise<FinancialCategory[]> {
    return await db.select().from(financialCategories);
  }

  async getFinancialCategory(id: number): Promise<FinancialCategory | undefined> {
    const [result] = await db
      .select()
      .from(financialCategories)
      .where(eq(financialCategories.id, id));
    return result;
  }

  async createFinancialCategory(category: InsertFinancialCategory): Promise<FinancialCategory> {
    const [result] = await db
      .insert(financialCategories)
      .values(category)
      .returning();
    return result;
  }

  async getCostCenters(companyId: number): Promise<CostCenter[]> {
    return await db
      .select()
      .from(costCenters)
      .where(eq(costCenters.companyId, companyId));
  }

  async getCostCenter(id: number): Promise<CostCenter | undefined> {
    const [result] = await db
      .select()
      .from(costCenters)
      .where(eq(costCenters.id, id));
    return result;
  }

  async createCostCenter(costCenter: InsertCostCenter): Promise<CostCenter> {
    const [result] = await db
      .insert(costCenters)
      .values(costCenter)
      .returning();
    return result;
  }

  async getChartOfAccounts(companyId: number): Promise<ChartOfAccount[]> {
    return await db
      .select()
      .from(chartOfAccounts)
      .where(eq(chartOfAccounts.companyId, companyId));
  }

  async getChartOfAccount(id: number): Promise<ChartOfAccount | undefined> {
    const [result] = await db
      .select()
      .from(chartOfAccounts)
      .where(eq(chartOfAccounts.id, id));
    return result;
  }

  async createChartOfAccount(account: InsertChartOfAccount): Promise<ChartOfAccount> {
    const [result] = await db
      .insert(chartOfAccounts)
      .values(account)
      .returning();
    return result;
  }

  async getPaymentMethods(): Promise<PaymentMethod[]> {
    return await db.select().from(paymentMethods);
  }

  async getPaymentMethod(id: number): Promise<PaymentMethod | undefined> {
    const [result] = await db
      .select()
      .from(paymentMethods)
      .where(eq(paymentMethods.id, id));
    return result;
  }

  async createPaymentMethod(method: InsertPaymentMethod): Promise<PaymentMethod> {
    const [result] = await db
      .insert(paymentMethods)
      .values(method)
      .returning();
    return result;
  }

  async getPayees(): Promise<Payee[]> {
    return await db.select().from(payees);
  }

  async getPayee(id: number): Promise<Payee | undefined> {
    const [result] = await db
      .select()
      .from(payees)
      .where(eq(payees.id, id));
    return result;
  }

  async createPayee(payee: InsertPayee): Promise<Payee> {
    const [result] = await db
      .insert(payees)
      .values(payee)
      .returning();
    return result;
  }

  async getAccountStatement(accountId: number, startDate: string, endDate: string): Promise<AccountStatement> {
    const account = await this.getBankAccount(accountId);
    if (!account) {
      throw new Error('Account not found');
    }

    const transactions = await db
      .select()
      .from(financialTransactions)
      .where(
        and(
          eq(financialTransactions.accountId, accountId),
          gte(financialTransactions.transactionDate, new Date(startDate)),
          lte(financialTransactions.transactionDate, new Date(endDate))
        )
      )
      .orderBy(asc(financialTransactions.transactionDate));

    const transactionReports: TransactionReport[] = transactions.map(t => ({
      id: t.id,
      date: new Date(t.transactionDate).toLocaleDateString('pt-BR'),
      description: t.description,
      category: 'Categoria', // Would join with categories table
      account: account.accountName,
      amount: parseFloat(t.amount),
      type: t.type as 'income' | 'expense',
      status: t.status,
    }));

    const openingBalance = parseFloat(account.balance || '0') - transactions.reduce((sum, t) => sum + parseFloat(t.amount), 0);
    const closingBalance = parseFloat(account.balance || '0');

    return {
      accountId: account.id,
      accountName: account.accountName,
      transactions: transactionReports,
      openingBalance,
      closingBalance,
      period: {
        startDate: new Date(startDate).toLocaleDateString('pt-BR'),
        endDate: new Date(endDate).toLocaleDateString('pt-BR'),
      },
    };
  }

  async getPendingTransactions(companyId: number): Promise<TransactionReport[]> {
    const transactions = await db
      .select()
      .from(financialTransactions)
      .where(
        and(
          eq(financialTransactions.companyId, companyId),
          eq(financialTransactions.status, 'pending')
        )
      )
      .orderBy(desc(financialTransactions.transactionDate));

    return transactions.map(t => ({
      id: t.id,
      date: new Date(t.transactionDate).toLocaleDateString('pt-BR'),
      description: t.description,
      category: 'Categoria', // Would join with categories table
      account: 'Conta', // Would join with accounts table
      amount: parseFloat(t.amount),
      type: t.type as 'income' | 'expense',
      status: t.status,
    }));
  }

  async getDailyTransactions(companyId: number, date: string): Promise<TransactionReport[]> {
    const targetDate = new Date(date);
    const nextDate = new Date(targetDate);
    nextDate.setDate(nextDate.getDate() + 1);

    const transactions = await db
      .select()
      .from(financialTransactions)
      .where(
        and(
          eq(financialTransactions.companyId, companyId),
          gte(financialTransactions.transactionDate, targetDate),
          lte(financialTransactions.transactionDate, nextDate)
        )
      )
      .orderBy(desc(financialTransactions.transactionDate));

    return transactions.map(t => ({
      id: t.id,
      date: new Date(t.transactionDate).toLocaleDateString('pt-BR'),
      description: t.description,
      category: 'Categoria', // Would join with categories table
      account: 'Conta', // Would join with accounts table
      amount: parseFloat(t.amount),
      type: t.type as 'income' | 'expense',
      status: t.status,
    }));
  }
}

export const storage = new DatabaseStorage();
