const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("frontend"));

var users = [
  {
    id: 1,
    name: "John",
    gender: "Male",
    image: "john.png",
  },
  {
    id: 2,
    name: "Jane",
    gender: "Female",
    image: "jane.png",
  },
];

var nextID = 3;

function findIndex(id) {
  for (var i = 0; i < users.length; i++) {
    if (id === users[i].id) return i;
  }
  return -1;
}
app.get("/api/users/random-user", function (req, res) {
  if (users.length === 0) {
    return res.status(404).json({
      message: "No users found",
    });
  }

  var num = Math.random();
  var randomIndex = Math.floor(num * users.length);
  var randomUser = users[randomIndex];

  return res.status(200).json(randomUser);
});
app.get("/api/users", function (req, res) {
  return res.status(200).json(users);
});

app.get("/api/users/:id", function (req, res) {
  var id = Number(req.params.id);
  var idx = findIndex(id);

  if (idx === -1) {
    return res.status(404).json({
      message: "User not found with id: " + id,
    });
  }

  return res.status(200).json(users[idx]);
});

app.post("/api/users", function (req, res) {
  if (!req.body.name || !req.body.gender) {
    return res.status(400).json({
      message: "Name and gender are required",
    });
  }

  var newuser = {
    id: nextID++,
    name: req.body.name,
    gender: req.body.gender,
    image: req.body.image || "",
  };

  users.push(newuser);

  return res.status(201).json({
    message: "User is created",
    user: newuser,
  });
});

app.patch("/api/users/:id", function (req, res) {
  var id = Number(req.params.id);
  var index = findIndex(id);

  if (index === -1) {
    return res.status(404).json({
      message: "User not found: " + id,
    });
  }

  if (req.body.name) {
    users[index].name = req.body.name;
  }

  if (req.body.gender) {
    users[index].gender = req.body.gender;
  }

  if (req.body.image) {
    users[index].image = req.body.image;
  }

  return res.status(200).json({
    message: "User updated successfully",
    updatedUser: users[index],
  });
});

app.delete("/api/users/:id", function (req, res) {
  var id = Number(req.params.id);
  var index = findIndex(id);

  if (index === -1) {
    return res.status(404).json({
      message: "User not found: " + id,
    });
  }

  users.splice(index, 1);

  return res.status(200).json({
    message: "User deleted successfully",
  });
});

// START SERVER
app.listen(port, function () {
  console.log("Server is running on: http://localhost:" + port);
});
