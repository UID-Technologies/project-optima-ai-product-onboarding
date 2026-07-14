const app = require("./app");
const { env } = require("./config");
const appLogger = require("./common/logger/logger");
const { sequelize } = require("./database/models");

const startServer = async () => {
  try {
    await sequelize.authenticate();

    app.listen(env.port, () => {
      appLogger.info(`${env.appName} running on port ${env.port}`);
    });
  } catch (error) {
    appLogger.error({
      message: `Failed to start ${env.appName}`,
      error: error.message,
    });

    process.exit(1);
  }
};

startServer();
