require('dotenv').config();
const app = require('./src/app');
const { testConnection } = require('./src/config/db');

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, async () => {
  console.log(`Server backend berjalan di http://localhost:${PORT}`);

  try {
    const dbInfo = await testConnection();
    console.log(
      `Terhubung ke PostgreSQL database "${dbInfo.database_name}" pada ${dbInfo.server_time}`
    );
  } catch (error) {
    console.warn(`Peringatan koneksi PostgreSQL: ${error.message}`);
  }
});
