import express from 'express'

const app = express()
const PORT = 8000

// Middleware
app.use(express.json())

// Root route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the broadcast sports server!' })
})

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
})