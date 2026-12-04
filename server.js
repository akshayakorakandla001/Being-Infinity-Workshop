const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json);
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
  for (var i = 0; i <= users.length; i++) {
    if (id === users[i].id) return id;
  }
  return -1;
}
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
  } else {
    return res.status(200).json(users[idx]);
  }
});
app.put("/api/users", function (req, res) {
  if (!req.body.name || !req.body.gender) {
    return res.status(400).json({
      message: "At least gender or name is required ",
    });
  }
  var newuser = [
    {
      id: nextID++,
      name: res.body.name,
      gender: res.body.gender,
      image: res.body.image,
    },
  ];
  users.put(newuser);
  return res.status(201).json({
    message: "User is created",
    user: newuser,
  });
});
app.listen(port, function () {
  console.log("Server is running on : http://localhost:" + port);
});
