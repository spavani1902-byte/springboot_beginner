var users = [];

function displayUser(user) {
    document.getElementById("userImage").src = user.image;
    document.getElementById("userName").textContent = user.name;
    document.getElementById("userGender").textContent = user.gender;
}

function getAndDisplayNextRandomUser() {

    if (users.length === 0) {
        console.log("Users are not loaded yet");
        return;
    }

    var randomIndex = Math.floor(Math.random() * users.length);
    var userData = users[randomIndex];

    displayUser(userData);
}

// Fetch users only once
fetch("https://springboot-beginner1.onrender.com/api/users")
    .then(function (res) {
        return res.json();
    })
    .then(function (data) {
        users = data;
        getAndDisplayNextRandomUser();
    })
    .catch(function (err) {
        console.error("Error fetching users:", err);
    });
