import express from "express";
import session from "express-session";
import routes from "./routes";

const app = express();
const port = 3000;

app.use(express.json());
app.use(session({
  secret: "your-secret-key",
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));

app.use(routes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});