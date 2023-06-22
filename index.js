require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const sequelize = require('./db')
const router = require('./routes/index')
const cors = require('cors')
const models = require('./models/models')
const fileUpload = require('express-fileupload')
const errorHandler = require('./middleware/ErrorHandlingMiddleware')
const cookieParser = require('cookie-parser')

const hostname = process.env.HOSTNAME || '127.0.0.1'
const PORT = process.env.PORT || 5000

const app = express()

app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_URL,
  })
)
app.use(cookieParser())
app.use(express.json())
// app.use(express.static())
app.use(fileUpload({}))
app.use('/api', router)
app.use(morgan(':method :url :status :res[content-length] - :response-time ms'))
app.use(errorHandler)

async function startServer() {
  try {
    await sequelize.authenticate()
    await sequelize.sync()
    app.listen(PORT, hostname, () => {
      console.log(`Server running at http://${hostname}:${PORT}/`)
    })
  } catch (e) {
    console.log(e)
  }
}

startServer()
