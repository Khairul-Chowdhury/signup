const express = require('express');
const morgan = require('morgan')

// DataBase
const dotenv = require("dotenv");
const connectDB = require("./config/db");
dotenv.config();

// Import routes
const authroutes = require('./routes/authRouters')


const app = express();

// connect to database
connectDB();

// Setup view pages
app.set('view engine', 'ejs')
app.set('views', 'views')

// MiddleWare
const middleware = [
    morgan('dev'),
    express.static('public'),
    express.urlencoded({ extended: true }),
    express.json()
]
app.use(middleware)

app.use('/auth', authroutes)

app.get('/', (req, res) => {
    res.render('pages/auth/dashboard', {title: 'Dashboard'})
})

// const PORT = process.env.PORT || 5050;
const PORT = 5050;
app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`)
})