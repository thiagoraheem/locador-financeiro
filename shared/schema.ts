import { pgTable, text, serial, integer, decimal, boolean, timestamp, uuid } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Financial Transactions (based on tbl_FINLancamentos)
export const financialTransactions = pgTable("financial_transactions", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull(),
  accountId: integer("account_id"),
  payeeId: integer("payee_id"),
  categoryId: integer("category_id").notNull(),
  paymentMethodId: integer("payment_method_id"),
  description: text("description").notNull(),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  transactionDate: timestamp("transaction_date").notNull(),
  dueDate: timestamp("due_date"),
  status: text("status").notNull().default("pending"), // pending, confirmed, cancelled
  type: text("type").notNull(), // income, expense, transfer
  referenceNumber: text("reference_number"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Companies (based on tbl_Empresa)
export const companies = pgTable("companies", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  tradeName: text("trade_name"),
  cnpj: text("cnpj").unique(),
  email: text("email"),
  isDefault: boolean("is_default").default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Bank Accounts (based on tbl_Conta)
export const bankAccounts = pgTable("bank_accounts", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull(),
  bankCode: text("bank_code").notNull(),
  bankName: text("bank_name").notNull(),
  agency: text("agency").notNull(),
  accountNumber: text("account_number").notNull(),
  accountName: text("account_name").notNull(),
  balance: decimal("balance", { precision: 15, scale: 2 }).default("0.00"),
  isDefault: boolean("is_default").default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Financial Categories (based on tbl_FINCategorias)
export const financialCategories = pgTable("financial_categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  type: text("type").notNull(), // income, expense
  parentId: integer("parent_id"),
  costCenterId: integer("cost_center_id"),
  chartAccountId: integer("chart_account_id"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Cost Centers (based on tbl_CostCenters)
export const costCenters = pgTable("cost_centers", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  parentId: integer("parent_id"),
  managerId: integer("manager_id"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Chart of Accounts (based on tbl_ChartOfAccounts)
export const chartOfAccounts = pgTable("chart_of_accounts", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull(),
  accountCode: text("account_code").notNull(),
  accountName: text("account_name").notNull(),
  accountType: text("account_type").notNull(), // asset, liability, equity, revenue, expense
  parentId: integer("parent_id"),
  isActive: boolean("is_active").default(true),
  isPayable: boolean("is_payable").default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Payment Methods (based on tbl_FINFormaPagamento)
export const paymentMethods = pgTable("payment_methods", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  isCash: boolean("is_cash").default(false),
  isTransfer: boolean("is_transfer").default(false),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Payees (based on tbl_FINFavorecido)
export const payees = pgTable("payees", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  document: text("document"), // CPF/CNPJ
  email: text("email"),
  phone: text("phone"),
  address: text("address"),
  type: text("type").notNull(), // customer, supplier, employee
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Insert schemas
export const insertFinancialTransactionSchema = createInsertSchema(financialTransactions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCompanySchema = createInsertSchema(companies).omit({
  id: true,
  createdAt: true,
});

export const insertBankAccountSchema = createInsertSchema(bankAccounts).omit({
  id: true,
  createdAt: true,
});

export const insertFinancialCategorySchema = createInsertSchema(financialCategories).omit({
  id: true,
  createdAt: true,
});

export const insertCostCenterSchema = createInsertSchema(costCenters).omit({
  id: true,
  createdAt: true,
});

export const insertChartOfAccountSchema = createInsertSchema(chartOfAccounts).omit({
  id: true,
  createdAt: true,
});

export const insertPaymentMethodSchema = createInsertSchema(paymentMethods).omit({
  id: true,
  createdAt: true,
});

export const insertPayeeSchema = createInsertSchema(payees).omit({
  id: true,
  createdAt: true,
});

// Types
export type FinancialTransaction = typeof financialTransactions.$inferSelect;
export type InsertFinancialTransaction = z.infer<typeof insertFinancialTransactionSchema>;
export type Company = typeof companies.$inferSelect;
export type InsertCompany = z.infer<typeof insertCompanySchema>;
export type BankAccount = typeof bankAccounts.$inferSelect;
export type InsertBankAccount = z.infer<typeof insertBankAccountSchema>;
export type FinancialCategory = typeof financialCategories.$inferSelect;
export type InsertFinancialCategory = z.infer<typeof insertFinancialCategorySchema>;
export type CostCenter = typeof costCenters.$inferSelect;
export type InsertCostCenter = z.infer<typeof insertCostCenterSchema>;
export type ChartOfAccount = typeof chartOfAccounts.$inferSelect;
export type InsertChartOfAccount = z.infer<typeof insertChartOfAccountSchema>;
export type PaymentMethod = typeof paymentMethods.$inferSelect;
export type InsertPaymentMethod = z.infer<typeof insertPaymentMethodSchema>;
export type Payee = typeof payees.$inferSelect;
export type InsertPayee = z.infer<typeof insertPayeeSchema>;

// Dashboard KPI Types
export type DashboardKPIs = {
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  pendingTransactions: number;
  revenueChange: number;
  expensesChange: number;
  profitChange: number;
  pendingChange: number;
};

// Report Types
export type TransactionReport = {
  id: number;
  date: string;
  description: string;
  category: string;
  account: string;
  amount: number;
  type: 'income' | 'expense';
  status: string;
};

export type AccountStatement = {
  accountId: number;
  accountName: string;
  transactions: TransactionReport[];
  openingBalance: number;
  closingBalance: number;
  period: {
    startDate: string;
    endDate: string;
  };
};
