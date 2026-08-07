function login(){
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username ==="admin" && password === "1234"){
        window.location.href = "dashboard.html";
    }
    else{
        document.getElementById("message").innerHTML =
        "Incorrect Username or Password.";
    }
}
document.getElementById("password").addEventListener("keydown", function(event) {
    if (event.key == "Enter") {
        login();
    }
});