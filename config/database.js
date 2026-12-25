const { Sequelize } = require("sequelize");
const { DB_NAME, DB_USER, DB_PASS, DB_PORT, DB_HOST } = require("./env");

const postgres = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  dialect: "postgres",
  port: DB_PORT,
  host: DB_HOST,
  logging: false,
}); // 1st - dbName , 2nd - dbUsername, 3rd - dbPassword

const connectDB = async () => {
  try {
    await postgres.authenticate();
    console.log("Database Connected Successfully");
    await postgres.sync({ alter: true });
    console.log("Postgres Synced Succesfully");
  } catch (error) {
    console.log(`Error Connecting to database ${error.message}`);
  }
};

module.exports = { postgres, connectDB };
