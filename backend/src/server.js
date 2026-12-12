import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { testConnection } from './config/database.js';
import { errorHandler } from './middleware/errorHandler.js';
import { successResponse, errorResponse } from './utils/response.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import assetRoutes from './routes/assetRoutes.js';
import loanRoutes from './routes/loanRoutes.js';
import returnRoutes from './routes/returnRoutes.js';
import maintenanceRoutes from './routes/maintenanceRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDistPath = path.resolve(__dirname, '../../frontend/dist');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// API Welcome & Health Route
app.get('/api', (req, res) => {
  return successResponse(res, 'Sistem Manajemen Sarana dan Prasarana (Asset Management) API Online', {
    version: '1.0.0',
    documentation: '/api/docs',
    endpoints: [
      '/api/auth',
      '/api/assets',
      '/api/loans',
      '/api/returns',
      '/api/maintenance',
      '/api/dashboard'
    ]
  });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/assets', assetRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/returns', returnRoutes);
app.use('/api/maintenance', maintenanceRoutes);
app.use('/api/dashboard', dashboardRoutes);

// 404 Handler khusus untuk endpoint /api/*
app.use('/api/*', (req, res) => {
  return errorResponse(res, `Endpoint tidak ditemukan: ${req.method} ${req.originalUrl}`, 404);
});

// Serve built React Frontend & clean SPA routes (tanpa .html)
if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    return successResponse(res, 'SIM-SARPRAS API Online (Jalankan npm run build:frontend untuk melayani UI di port ini)');
  });
  app.use((req, res) => {
    return errorResponse(res, `Endpoint tidak ditemukan: ${req.method} ${req.originalUrl}`, 404);
  });
}

// Global Error Handler
app.use(errorHandler);

// Start Server
// Start Server (hanya di lokal, di Vercel app diekspor)
if (!process.env.VERCEL) {
  app.listen(PORT, async () => {
    console.log(`🚀 Sarpras API Server running on http://localhost:${PORT}`);
    await testConnection();
  });
}

export default app;
