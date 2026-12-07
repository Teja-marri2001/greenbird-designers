const { sequelize } = require('../config/database');

/**
 * Check API and Database Health Status
 * GET /api/health
 */
const getHealthStatus = async (req, res, next) => {
  try {
    let dbStatus = 'disconnected';
    let dbError = null;

    try {
      await sequelize.authenticate();
      dbStatus = 'connected';
    } catch (err) {
      dbError = err.message;
    }

    const isHealthy = dbStatus === 'connected';

    res.status(isHealthy ? 200 : 503).json({
      success: isHealthy,
      message: isHealthy ? 'GreenBird Designers API is healthy' : 'API service running with degraded database connectivity',
      data: {
        status: isHealthy ? 'healthy' : 'degraded',
        database: {
          status: dbStatus,
          name: process.env.DB_NAME || 'greenbird_designers',
          host: process.env.DB_HOST || 'localhost',
          port: process.env.DB_PORT || 3306,
          error: dbError
        },
        server: {
          nodeEnv: process.env.NODE_ENV || 'development',
          uptime: `${Math.floor(process.uptime())}s`,
          timestamp: new Date().toISOString()
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getHealthStatus
};
