import express from 'express';
import { fileURLToPath } from 'url'
import path from 'path'
import 'dotenv/config'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express();

// setup static folder
app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
