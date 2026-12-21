import { spawn } from 'node:child_process'
import newman from 'newman'
import { API_URL, SERVER_DIR, SERVER_ENV } from '../test-env.js'

// Starts a test server, runs the Postman collection against it, then stops the server.

const env = { ...process.env, ...SERVER_ENV }
const server = spawn(process.execPath, ['src/index.js'], { cwd: SERVER_DIR, env, stdio: 'pipe' })
let log = ''
server.stderr.on('data', (data) => (log += data))

await new Promise((resolve, reject) => {
  server.stdout.on('data', (data) => String(data).includes('Docs:') && resolve())
  server.on('exit', () => reject(new Error(`The server did not start.\n${log}`)))
})

newman.run(
  {
    collection: 'postman/TaskFlow.postman_collection.json',
    envVar: [{ key: 'baseUrl', value: API_URL }],
    reporters: 'cli',
  },
  (error, summary) => {
    server.kill()
    if (error) console.error(error)
    process.exit(error || summary.run.failures.length > 0 ? 1 : 0)
  },
)
