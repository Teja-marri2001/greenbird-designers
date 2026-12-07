const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const app = require('./app');
const { testConnection } = require('./config/database');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    console.log('🚀 Initializing GreenBird Designers Backend Server...');
    
    // Test database connection
    const dbResult = await testConnection();
    if (!dbResult.success) {
      console.warn('⚠️ Warning: Database connection failed on startup. Please ensure MySQL/XAMPP is running.');
    }

    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`====================================================`);
      console.log(` GreenBird Designers Backend Server`);
      console.log(` "You Imagine It. We Stitch It."`);
      console.log(`====================================================`);
      console.log(` Environment : ${process.env.NODE_ENV || 'development'}`);
      console.log(` Listening on: http://localhost:${PORT}`);
      console.log(` Health API  : http://localhost:${PORT}/api/health`);
      console.log(` DB Status   : ${dbResult.success ? 'CONNECTED' : 'NOT CONNECTED'}`);
      console.log(`====================================================`);
    });

    server.on('error', (error) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is already in use by another process.`);
        console.error(`💡 Tip: Stop any running backend instance or change the PORT in backend/.env`);
        process.exit(1);
      } else {
        console.error('❌ Server error:', error);
        process.exit(1);
      }
    });

    // Graceful shutdown handling
    const shutdown = () => {
      console.log('\n🛑 Gracefully shutting down server...');
      server.close(() => {
        console.log('✅ HTTP server closed.');
        process.exit(0);
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
