require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const sequelize = require('./db/config')
const router = require('./routes/index')
const cors = require('cors')
const models = require('./db/models/entities/index')
const fileUpload = require('express-fileupload')
const errorHandler = require('./middleware/ErrorHandlingMiddleware')
const notFoundHandler = require('./middleware/NotFoundMiddleware')
const cookieParser = require('cookie-parser')

const hostname = process.env.HOSTNAME
const PORT = process.env.PORT
const app = express()

// add when you run locally: 'http://localhost:3000', 'exp://192.168.1.146:8081', //

const whitelist = [
  'http://192.168.1.146:8081',
  'http://localhost:3000',
  process.env.CLIENT_URL,
]

const corsOptions = {
  credentials: true,
  origin: function (origin, callback) {
    if (whitelist.indexOf(origin) !== -1 || !origin) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], // allowed HTTP methods
  allowedHeaders: ['Content-Type', 'Authorization'], // allowed headers
  preflightContinue: false,
  optionsSuccessStatus: 204,
}

app.use(cors(corsOptions))
app.options('*', cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
// app.use(express.static())
app.use(fileUpload({}))
app.use('/api', router)
app.use(morgan(':method :url :status :res[content-length] - :response-time ms'))
app.use(notFoundHandler)
app.use(errorHandler)

async function startServer() {
  try {
    await sequelize.authenticate()
    await sequelize.sync()
    app.listen(PORT, hostname, () => {
      console.log(`Server running at https://${hostname}:${PORT}/`)
    })
  } catch (e) {
    console.log(e)
  }
}

startServer()
