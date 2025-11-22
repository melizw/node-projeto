const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
    session({
        secret: "segredo123",
        resave: false,
        saveUninitialized: false,
    })
);

app.use(express.static(path.join(__dirname, "../public")));
app.set("views", path.join(__dirname, "../views"));

let produtos = [];

app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "../views/login.html"));
});

app.post("/login", (req, res) => {
    const { usuario, senha } = req.body;

    if (usuario === "admin" && senha === "123") {
        req.session.user = usuario;
        res.cookie("ultimoAcesso", new Date().toLocaleString());
        return res.redirect("/api/produtos");
    }
    res.send("Usuário ou senha inválidos");
});

app.get("/produtos", (req, res) => {
    if (!req.session.user) return res.redirect("/api/login");
    res.sendFile(path.join(__dirname, "../views/produtos.html"));
});

app.get("/listar", (req, res) => {
    res.json({
        ultimoAcesso: req.cookies.ultimoAcesso || "Nenhum",
        produtos: produtos
    });
});

app.post("/cadastrar", (req, res) => {
    if (!req.session.user) return res.redirect("/api/login");
    produtos.push(req.body);
    res.redirect("/api/produtos");
});

app.get("/logout", (req, res) => {
    req.session.destroy();
    res.redirect("/api/login");
});

module.exports = app;
