var users = [
    {
        "name" : "john due",
        "gender" : "male",
        "image" : "john.png"
    },
    {
        "name": "jane doe",
        "gender": "female",
        "image": "jane.png"
    }
]
var curid = 0;

function toggleUser() {
    curid = (curid + 1) % users.length;
    var userindex = document.getElementById("userindex");
    userindex.innerHTML = users[curid].name;
    var usergender = document.getElementById("usergender");
    usergender.innerHTML = users[curid].gender;
    var userimage = document.getElementById("userimage");
    userimage.src = users[curid].image;
}

function randomUser() {
    fetch('https://randomuser.me/api/')
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {
            var userimage = document.getElementById("userimage");
            userimage.src = data.results[0].picture.large;
            var userindex = document.getElementById("userindex");
            userindex.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            var usergender = document.getElementById("usergender");
            usergender.innerHTML = data.results[0].gender;
        })
        .catch(function(err) {
            console.log('Error fetching random user:', err);
        });
    }

function myrandomUser() {
    fetch('/api/users/randomuser')
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {
            var userimage = document.getElementById("userimage");
            userimage.src = data.image;
            var userindex = document.getElementById("userindex");
            userindex.innerHTML = data.name;
            var usergender = document.getElementById("usergender");
            usergender.innerHTML = data.gender;
        })
        .catch(function(err) {
            console.log('Error fetching my random user:', err);
        });
}