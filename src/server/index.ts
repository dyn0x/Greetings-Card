import express from 'express';
import session from 'express-session';
import connectPgSimple from 'connect-pg-simple';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(
  session({
    store: new (connectPgSimple(session))(),
    secret: 'your-secret-key',
    resave: false,
    saveUninitialized: true,
  })
);

// Add health check route
import { healthCheck } from './health';
app.get('/health', healthCheck);

// Other routes and middleware
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});