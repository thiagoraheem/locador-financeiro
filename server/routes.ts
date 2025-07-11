import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

const transactionFiltersSchema = z.object({
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  categoryId: z.number().optional(),
  accountId: z.number().optional(),
  type: z.string().optional(),
  status: z.string().optional(),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard endpoints
  app.get("/api/dashboard/kpis", async (req, res) => {
    try {
      const companyId = parseInt(req.query.companyId as string) || 1;
      const startDate = req.query.startDate as string || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
      const endDate = req.query.endDate as string || new Date().toISOString();
      
      const kpis = await storage.getDashboardKPIs(companyId, startDate, endDate);
      res.json(kpis);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dashboard KPIs" });
    }
  });

  app.get("/api/dashboard/recent-transactions", async (req, res) => {
    try {
      const companyId = parseInt(req.query.companyId as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      
      const transactions = await storage.getRecentTransactions(companyId, limit);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch recent transactions" });
    }
  });

  // Financial transactions endpoints
  app.get("/api/transactions", async (req, res) => {
    try {
      const companyId = parseInt(req.query.companyId as string) || 1;
      const filters = transactionFiltersSchema.parse({
        startDate: req.query.startDate,
        endDate: req.query.endDate,
        categoryId: req.query.categoryId ? parseInt(req.query.categoryId as string) : undefined,
        accountId: req.query.accountId ? parseInt(req.query.accountId as string) : undefined,
        type: req.query.type,
        status: req.query.status,
      });
      
      const transactions = await storage.getFinancialTransactions(companyId, filters);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });

  app.get("/api/transactions/pending", async (req, res) => {
    try {
      const companyId = parseInt(req.query.companyId as string) || 1;
      const transactions = await storage.getPendingTransactions(companyId);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch pending transactions" });
    }
  });

  app.get("/api/transactions/daily", async (req, res) => {
    try {
      const companyId = parseInt(req.query.companyId as string) || 1;
      const date = req.query.date as string || new Date().toISOString();
      const transactions = await storage.getDailyTransactions(companyId, date);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch daily transactions" });
    }
  });

  // Companies endpoints
  app.get("/api/companies", async (req, res) => {
    try {
      const companies = await storage.getCompanies();
      res.json(companies);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch companies" });
    }
  });

  app.get("/api/companies/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const company = await storage.getCompany(id);
      if (!company) {
        return res.status(404).json({ error: "Company not found" });
      }
      res.json(company);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch company" });
    }
  });

  // Bank accounts endpoints
  app.get("/api/accounts", async (req, res) => {
    try {
      const companyId = parseInt(req.query.companyId as string) || 1;
      const accounts = await storage.getBankAccounts(companyId);
      res.json(accounts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bank accounts" });
    }
  });

  app.get("/api/accounts/:id/statement", async (req, res) => {
    try {
      const accountId = parseInt(req.params.id);
      const startDate = req.query.startDate as string || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
      const endDate = req.query.endDate as string || new Date().toISOString();
      
      const statement = await storage.getAccountStatement(accountId, startDate, endDate);
      res.json(statement);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch account statement" });
    }
  });

  // Financial categories endpoints
  app.get("/api/categories", async (req, res) => {
    try {
      const companyId = req.query.companyId ? parseInt(req.query.companyId as string) : undefined;
      const categories = await storage.getFinancialCategories(companyId);
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch financial categories" });
    }
  });

  // Cost centers endpoints
  app.get("/api/cost-centers", async (req, res) => {
    try {
      const companyId = parseInt(req.query.companyId as string) || 1;
      const costCenters = await storage.getCostCenters(companyId);
      res.json(costCenters);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cost centers" });
    }
  });

  // Chart of accounts endpoints
  app.get("/api/chart-of-accounts", async (req, res) => {
    try {
      const companyId = parseInt(req.query.companyId as string) || 1;
      const accounts = await storage.getChartOfAccounts(companyId);
      res.json(accounts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch chart of accounts" });
    }
  });

  // Payment methods endpoints
  app.get("/api/payment-methods", async (req, res) => {
    try {
      const methods = await storage.getPaymentMethods();
      res.json(methods);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch payment methods" });
    }
  });

  // Payees endpoints
  app.get("/api/payees", async (req, res) => {
    try {
      const payees = await storage.getPayees();
      res.json(payees);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch payees" });
    }
  });

  // Reports endpoints
  app.get("/api/reports/financial", async (req, res) => {
    try {
      const companyId = parseInt(req.query.companyId as string) || 1;
      const startDate = req.query.startDate as string || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
      const endDate = req.query.endDate as string || new Date().toISOString();
      
      const [kpis, transactions] = await Promise.all([
        storage.getDashboardKPIs(companyId, startDate, endDate),
        storage.getFinancialTransactions(companyId, { startDate, endDate })
      ]);
      
      res.json({ kpis, transactions });
    } catch (error) {
      res.status(500).json({ error: "Failed to generate financial report" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
