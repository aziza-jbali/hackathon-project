// //  app.listen(3008,()=>console.log("server run on port 3008"))

// const express = require("express");
// const path = require("path");
// const mongoose = require("mongoose");
// //const bcrypt = require("bcrypt"); // hadhi rahi optional if I want to hash passwords
// const bcrypt = require('bcryptjs');
// const app = express();

// // MongoDB connection
// mongoose.connect("mongodb://localhost:27017/education", {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log("Database connected successfully"))
// .catch(() => console.log("Database cannot be connected"));

// // Middleware to parse form data
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));

// // Schema and Model
// const loginSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true }
// });

// // Force collection name to "users"
// const User = mongoose.model("users", loginSchema); // 'users' matches your collection name

// app.post("/signup", async (req, res) => {
//   try {
//     console.log("Request body:", req.body);

//     const existingUser = await User.findOne({ email: req.body.email });
//     if (existingUser) {
//       return res.status(400).send("Email already registered");
//     }

//     // const hashedPassword = await bcrypt.hash(req.body.password, 10);

//     const data = {
//       name: req.body.username,
//       email: req.body.email,
//       password: hashedPassword,
//     };

//     const userData = await User.create(data);
//     console.log("User created:", userData);
//     res.status(201).send("Your account was created successfully");
//   } catch (err) {
//     console.error("Signup error:", err.message);
//     res.status(500).send("Something went wrong: " + err.message);
//   }
// });

// //login
// app.post('/login', async (req, res) => {
//   const { email, password } = req.body;
//   const user = await User.findOne({ email });

//   if (user) {
//     // const isMatch = await bcrypt.compare(password, user.password);
//     const isMatch=true;
//     if (isMatch) {
//       res.send('Login successful');
//     } else {
//       res.send('Invalid email or password');
//     }
//   } else {
//     res.send('Invalid email or password');
//   }
// });

// // Serve static files
// app.use("/assets", express.static(path.join(__dirname, "assets")));
// app.use("/images1", express.static(path.join(__dirname, "images1")));
// app.use("/videos", express.static(path.join(__dirname, "videos")));

// // View engine
// app.set("view engine", "ejs");

// // Routes
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "index.html"));
// });
// app.get("/evec", (req, res) => {
//   res.sendFile(path.join(__dirname, "events.html"));
// });

// app.get("/signup", (req, res) => {
//   res.render("signup");
// });

// app.get("/login", (req, res) => {
//   res.render("login");
// });

// app.get("/jeux", (req, res) => {
//   res.sendFile(path.join(__dirname, "jeux.html"));
// });

// app.get("/jeux2", (req, res) => {
//   res.sendFile(path.join(__dirname, "jeux2.html"));
// });
// app.get("/jeux3", (req, res) => {
//    res.sendFile(path.join(__dirname, "jeux3.html"));
// });
// app.get("/jeux4", (req, res) => {
//    res.sendFile(path.join(__dirname, "jeux4.html"));
// });
// app.get("/contact", (req, res) => {
//    res.sendFile(path.join(__dirname, "contact.html"));
// });

// // Start the server
// app.listen(3009, () => {
//   console.log("Server running on port 3009");
// });

// app.get("/about1", (req, res) => {
//   res.sendFile(path.join(__dirname, "about1.html"));
// });
// app.get("/courses", (req, res) => {
//   res.sendFile(path.join(__dirname, "courses.html"));
// });
// ///
// const forumDb = mongoose.createConnection('mongodb://localhost:27017/forum', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// });

// // الاستماع لحدث الاتصال لقاعدة بيانات المنتدى
// forumDb.on('connected', () => {
//   console.log(" database connected")
// });
// const messageSchema = new mongoose.Schema({
//     username: String,
//     message: String,
//     date: { type: Date, default: Date.now }
// });
// const Message = mongoose.model('Message', messageSchema);

// app.get('/forum', (req, res) => {
//     Message.find()
//         .sort({ date: -1 })
//         .then(messages => {
//             res.render('index1', { messages });
//         })
//         .catch(err => console.log(err));
// });

// // إعداد المسار لإضافة رسالة جديدة
// app.post('/add-message', (req, res) => {
//     const { username, message } = req.body;
//     const newMessage = new Message({ username, message });

//     newMessage.save()
//         .then(() => res.redirect('/'))
//         .catch(err => console.log(err));
// });

// app.listen(3008,()=>console.log("server run on port 3008"))

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs"); // ✅ استخدمنا bcryptjs
const app = express();

// MongoDB connection
mongoose
  .connect("mongodb://localhost:27017/education", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Database connected successfully"))
  .catch((err) => console.log("Database cannot be connected", err));

// Middleware to parse form data
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Schema and Model
const loginSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

// Force collection name to "users"
const User = mongoose.model("users", loginSchema); // 'users' matches your collection name

// ------------------- SIGNUP -------------------
app.post("/signup", async (req, res) => {
  try {
    console.log("Request body:", req.body);

    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).send("Email already registered");
    }

    // تشفير كلمة السر قبل حفظها
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const data = {
      name: req.body.username,
      email: req.body.email,
      password: hashedPassword, // نحفظ الكلمة المشفرة
    };

    const userData = await User.create(data);
    console.log("User created:", userData);
    res.status(201).send("Your account was created successfully");
  } catch (err) {
    console.error("Signup error:", err.message);
    res.status(500).send("Something went wrong: " + err.message);
  }
});

// ------------------- LOGIN -------------------
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.send("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (isMatch) {
      res.send("Login successful");
    } else {
      res.send("Invalid email or password");
    }
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).send("Something went wrong: " + err.message);
  }
});

// ------------------- STATIC FILES -------------------
app.use("/assets", express.static(path.join(__dirname, "assets")));
app.use("/images1", express.static(path.join(__dirname, "images1")));
app.use("/videos", express.static(path.join(__dirname, "videos")));

// View engine
app.set("view engine", "ejs");

// ------------------- ROUTES -------------------
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));
app.get("/evec", (req, res) =>
  res.sendFile(path.join(__dirname, "events.html"))
);
app.get("/signup", (req, res) => res.render("signup"));
app.get("/login", (req, res) => res.render("login"));
app.get("/jeux", (req, res) => res.sendFile(path.join(__dirname, "jeux.html")));
app.get("/jeux2", (req, res) =>
  res.sendFile(path.join(__dirname, "jeux2.html"))
);
app.get("/jeux3", (req, res) =>
  res.sendFile(path.join(__dirname, "jeux3.html"))
);
app.get("/jeux4", (req, res) =>
  res.sendFile(path.join(__dirname, "jeux4.html"))
);
app.get("/contact", (req, res) =>
  res.sendFile(path.join(__dirname, "contact.html"))
);
app.get("/about1", (req, res) =>
  res.sendFile(path.join(__dirname, "about1.html"))
);
app.get("/courses", (req, res) =>
  res.sendFile(path.join(__dirname, "courses.html"))
);

// ------------------- SERVER -------------------
app.listen(3009, () => console.log("Server running on port 3009"));

// ------------------- FORUM -------------------
const forumDb = mongoose.createConnection("mongodb://localhost:27017/forum", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

forumDb.on("connected", () => console.log("Forum database connected"));

const messageSchema = new mongoose.Schema({
  username: String,
  message: String,
  date: { type: Date, default: Date.now },
});
const Message = mongoose.model("Message", messageSchema);

app.get("/forum", async (req, res) => {
  try {
    const messages = await Message.find().sort({ date: -1 });
    res.render("index1", { messages });
  } catch (err) {
    console.error(err);
  }
});

app.post("/add-message", async (req, res) => {
  try {
    const { username, message } = req.body;
    const newMessage = new Message({ username, message });
    await newMessage.save();
    res.redirect("/forum");
  } catch (err) {
    console.error(err);
  }
});
