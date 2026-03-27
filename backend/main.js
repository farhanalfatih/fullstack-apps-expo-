import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.route.js'

// Load environment variables
dotenv.config()

// {
//   "username": "alnaaaaaa",
//    "fullname":"farhan",
//    "password": "879054",
//    "email": "alfatihf504@gmail.com"
// }

const app = express()
const port = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/auth', authRoutes)

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
