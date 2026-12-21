import { app } from './app.js'
import { PORT } from './config.js'
import { sequelize } from './db.js'

await sequelize.sync() // creates the tables that do not exist yet

app.listen(PORT, 'localhost', (err) => {
  if (err) throw err // for example, the port is already in use
  console.log(`API:  http://localhost:${PORT}/api`)
  console.log(`Docs: http://localhost:${PORT}/api-docs`)
})
