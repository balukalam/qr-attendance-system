function studentLogin(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    if(
        username==="student" &&
        password==="student123"
    ){

        localStorage.setItem(
            "role",
            "student"
        );

        window.location.href=
        "index.html";

    }

    else{

        alert(
        "Invalid Student Credentials"
        );

    }

}

function facultyLogin(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    if(
        username==="faculty" &&
        password==="faculty123"
    ){

        localStorage.setItem(
            "role",
            "faculty"
        );

        window.location.href=
        "dashboard.html";

    }

    else{

        alert(
        "Invalid Faculty Credentials"
        );

    }

}