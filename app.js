require('dotenv').config();
const express = require('express');
const expressLayout = require('express-ejs-layouts');
const methodOverride = require('method-override');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const MongoStore = require('connect-mongo');


const connectDb = require('./server/config/db');
const bodyParser = require('body-parser');

const { isActiveRoute } = require('./server/helpers/routeHelpers');

const app = express();
const port = process.env.PORT || 5000;

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(methodOverride('_method'));

app.use(session({
    secret:'keyboard cat',
    resave: false,
    saveUnitialized: true,
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI  }),

}));

// template engine
app.use(expressLayout);
app.set('layout', './layouts/main');
app.set('view engine', 'ejs');
app.locals.isActiveRoute = isActiveRoute;

// Start server ONLY after DB connects
connectDb().then(() => {
    console.log("Database connected!");

    app.use('/', require('./server/routes/main'));
    app.use('/', require('./server/routes/admin'));

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}).catch(err => {
    console.error("Failed to connect to MongoDB:", err);
});
