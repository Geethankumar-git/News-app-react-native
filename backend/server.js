const jsonServer = require('json-server');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

server.use(cors());
server.use(jsonServer.bodyParser);
server.use(middlewares);

const getDb = () =>
  JSON.parse(fs.readFileSync(path.join(__dirname, 'db.json'), 'utf-8'));  

server.post('/login', (req, res) => {
  const { identifier, password } = req.body;
  const db = getDb();

  const user = db.users.find(
    (u) =>
      (u.email === identifier || u.phone === identifier) &&
      u.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: 'Invalid email/phone or password',
    });
  }

  return res.status(200).json({
    message: 'Login successful',
    token: 'fake-jwt-token',
    user,
  });
});

server.post('/register', (req, res) => {
  const { name, email, phone, password, role } = req.body;
  const db = getDb();

  const exists = db.users.some(
    (u) => u.email === email || u.phone === phone
  );

  if (exists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const newUser = {
    id: db.users.length + 1,
    name,
    email,
    phone,
    password,
    role,
  };

  db.users.push(newUser);
  fs.writeFileSync(
    path.join(__dirname, 'db.json'),
    JSON.stringify(db, null, 2)
  );

  return res.status(201).json({
    message: 'User registered successfully',
    user: newUser,
  });
});

server.patch('/articles/:id/approve', (req, res) => {
  const db = getDb();
  const articleId = parseInt(req.params.id);
  const article = db.articles.find((a) => a.id === articleId);

  if (!article) {
    return res.status(404).json({ message: 'Article not found' });
  }

  article.status = 'approved';

  fs.writeFileSync(
    path.join(__dirname, 'db.json'),
    JSON.stringify(db, null, 2)
  );

  return res.status(200).json({
    message: 'Article approved successfully',
    article,
  });
});

// ✔ /news COMBINED ENDPOINT
server.get('/news', (req, res) => {
  const db = getDb();

  const response = {
    breakingNews: db.breakingNews || [],
    recommendations: db.breakingNews?.slice(0, 5) || [],
    stories: db.articles || [],
    categories: db.categories || {},
  };

  res.status(200).json(response);
});

// ❗ MUST BE BELOW ALL CUSTOM ROUTES
server.use(router);

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`JSON Server running at http://localhost:${PORT}`);
});




// const express = require('express');
// const cors = require('cors');
// const fs = require('fs');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');

// const app = express();
// const PORT = 3000;
// const SECRET_KEY = 'NEWS_APP_SECRET_KEY';

// app.use(cors());
// app.use(express.json());

// const DB_PATH = './db.json';

// /* =======================
//    Utility functions
// ======================= */

// const readDB = () => {
//   const data = fs.readFileSync(DB_PATH, 'utf-8');
//   return JSON.parse(data);
// };

// const writeDB = (data) => {
//   fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
// };

// const generateToken = (user) => {
//   return jwt.sign(
//     { id: user.id, role: user.role, email: user.email },
//     SECRET_KEY,
//     { expiresIn: '1d' }
//   );
// };

// /* =======================
//    Middleware
// ======================= */

// const authenticate = (req, res, next) => {
//   const authHeader = req.headers.authorization;
//   if (!authHeader)
//     return res.status(401).json({ message: 'Token missing' });

//   const token = authHeader.split(' ')[1];
//   jwt.verify(token, SECRET_KEY, (err, decoded) => {
//     if (err) return res.status(403).json({ message: 'Invalid token' });
//     req.user = decoded;
//     next();
//   });
// };

// const authorize = (roles) => {
//   return (req, res, next) => {
//     if (!roles.includes(req.user.role)) {
//       return res.status(403).json({ message: 'Access denied' });
//     }
//     next();
//   };
// };

// /* =======================
//    Auth APIs
// ======================= */

// // Register (Admin only usually)
// app.post('/register', async (req, res) => {
//   const { name, email, password, role } = req.body;
//   const db = readDB();

//   const exists = db.users.find((u) => u.email === email);
//   if (exists) {
//     return res.status(400).json({ message: 'User already exists' });
//   }

//   const hashedPassword = await bcrypt.hash(password, 10);

//   const newUser = {
//     id: Date.now(),
//     name,
//     email,
//     password: hashedPassword,
//     role, // admin | reporter | editor | reader
//   };

//   db.users.push(newUser);
//   writeDB(db);

//   res.json({ message: 'User registered successfully' });
// });

// // Login
// app.post('/login', async (req, res) => {
//   const { email, password } = req.body;
//   const db = readDB();

//   const user = db.users.find((u) => u.email === email);
//   if (!user) return res.status(401).json({ message: 'Invalid email' });

//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch)
//     return res.status(401).json({ message: 'Invalid password' });

//   const token = generateToken(user);

//   res.json({
//     token,
//     user: {
//       id: user.id,
//       name: user.name,
//       role: user.role,
//       email: user.email,
//     },
//   });
// });

// /* =======================
//    News APIs
// ======================= */

// // Reader – Approved news only
// app.get('/articles', (req, res) => {
//   const db = readDB();
//   const approved = req.query.approved;

//   let articles = db.articles;
//   if (approved === 'true') {
//     articles = articles.filter((a) => a.approved === true);
//   }

//   res.json({ data: articles });
// });

// // Reporter – Create news
// app.post(
//   '/articles',
//   authenticate,
//   authorize(['reporter']),
//   (req, res) => {
//     const { title, content, image } = req.body;
//     const db = readDB();

//     const newArticle = {
//       id: Date.now(),
//       title,
//       content,
//       image,
//       approved: false,
//       createdBy: req.user.id,
//     };

//     db.articles.push(newArticle);
//     writeDB(db);

//     res.json({ message: 'News created, waiting for approval' });
//   }
// );

// // Editor – Approve news
// app.put(
//   '/articles/:id/approve',
//   authenticate,
//   authorize(['editor']),
//   (req, res) => {
//     const db = readDB();
//     const article = db.articles.find(
//       (a) => a.id === Number(req.params.id)
//     );

//     if (!article)
//       return res.status(404).json({ message: 'Article not found' });

//     article.approved = true;
//     writeDB(db);

//     res.json({ message: 'Article approved' });
//   }
// );

// /* =======================
//    Admin APIs
// ======================= */

// // Admin – Get all users
// app.get(
//   '/users',
//   authenticate,
//   authorize(['admin']),
//   (req, res) => {
//     const db = readDB();
//     res.json(db.users);
//   }
// );

// /* =======================
//    Server start
// ======================= */

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
