var users = [
  {
    name: "John",
    gender: "Male",
    image: "john.png",
  },
  {
    name: "Jane",
    gender: "Female",
    image: "jane.png",
  },
];

var curid = 0;
function toggleUser() {
  curid = (curid + 1) % users.length;
  var userImage = document.getElementById("user-image");
  var userName = document.getElementById("user-name");
  var userGender = document.getElementById("user-gender");

  userImage.src = users[curid].image;
  userName.innerHTML = users[curid].name;
  userGender.innerHTML = users[curid].gender;
}

function randomUser() {
  fetch("https://randomuser.me/api")
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      var userImage = document.getElementById("user-image");
      var userName = document.getElementById("user-name");
      var userGender = document.getElementById("user-gender");

      userImage.src = data.results[0].picture.large;
      userName.innerHTML =
        data.results[0].name.first + " " + data.results[0].name.last;
      userGender.innerHTML = data.results[0].gender;
    })
    .catch(function (err) {
      console.log(err);
    });
}

function myRandom() {
  fetch("/api/users/random-user")
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      var userImage = document.getElementById("user-image");
      var userName = document.getElementById("user-name");
      var userGender = document.getElementById("user-gender");
      userImage.src = data.image;
      userName.innerHTML = data.name;
      userGender.innerHTML = data.gender;
    })
    .catch(function (err) {
      console.log(err);
    });
}
