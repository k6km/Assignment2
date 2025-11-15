var form = document.getElementById("userForm");
var countInput = document.getElementById("count");
var genderSelect = document.getElementById("gender");
var message = document.getElementById("message");
var results = document.getElementById("results");
var clearBtn = document.getElementById("clearBtn");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    message.textContent = "";

    var count = parseInt(countInput.value, 10);

    if (isNaN(count) || count < 1 || count > 5) {
        message.textContent = "Please choose a number between 1 and 5.";
        return;
    }

    fetchUsers();
});

countInput.addEventListener("keyup", function () {
    message.textContent = "";
});

clearBtn.addEventListener("click", function () {
    results.innerHTML = "";
    message.textContent = "All users cleared.";
});

function fetchUsers() {
    var count = parseInt(countInput.value, 10);
    var gender = genderSelect.value;

    var url = "https://randomuser.me/api/?results=" + count;

    if (gender) {
        url += "&gender=" + gender;
    }

    message.textContent = "Loading...";

    fetch(url)
        .then(function (response) {
            if (!response.ok) {
                throw new Error();
            }
            return response.json();
        })
        .then(function (data) {
            if (!data.results || data.results.length === 0) {
                message.textContent = "No data returned from API.";
                return;
            }

            showUsers(data.results);
            message.textContent = "Users loaded successfully.";
        })
        .catch(function () {
            message.textContent = "Error: Could not load data. Try again.";
        });
}

function showUsers(users) {
    var html = "";

    users.forEach(function (user) {
        var fullName = user.name.title + " " + user.name.first + " " + user.name.last;
        var email = user.email;
        var city = user.location.city;
        var country = user.location.country;
        var age = user.dob.age;

        html += "<div class='user-card'>";
        html += "<h3>" + fullName + "</h3>";
        html += "<p>Email: " + email + "</p>";
        html += "<p>City: " + city + "</p>";
        html += "<p>Country: " + country + "</p>";
        html += "<p>Age: " + age + "</p>";
        html += "</div>";
    });

    results.innerHTML = html;
}
