const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const path = require("path");

// New imports
const ownersRouter = require("./routes/ownersrouter");
const usersRouter = require("./routes/usersrouter");
const productsRouter = require("./routes/productsrouter");
const db = require("./config/mongoose-connection"); // Executes the DB connection code

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

// Routes setup
app.use("/owners", ownersRouter);
app.use("/users", usersRouter);
app.use("/products", productsRouter);

app.listen(3000);