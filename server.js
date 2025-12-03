const express = require('express');
const app = express();
const PORT = 3003;
const userRoutes = require('./routes/user');
const adminRoutes = require('./routes/admin');
const path = require('path');
const connectDB = require('./db/connectDB');
const session = require('express-session');
const nocache = require('nocache');

app.use(nocache());
app.use(session({
    secret: 'mysecretKey',
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 1000*60*60*24
    }
}))


app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.use('/user', userRoutes);
app.use('/admin', adminRoutes);

app.set('views',path.join(__dirname,'views'));
app.set('view engine', 'hbs');
app.use(express.static('public'))

connectDB();

app.listen(PORT, () => console.log(`Server is Running on http://localhost:${PORT}`));