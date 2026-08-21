// ========================================
// AUTH PAGE CHECK
// ========================================

if(
    localStorage.getItem("isLoggedIn")
    ===
    "true"
){

    window.location.replace(
        "index.html"
    );

}

function showMessage(
    id,
    message,
    type
){

    const element =
        document.getElementById(id);


    if(element){

        element.textContent =
            message;


        element.className =
            "auth-message " + type;

    }

}

// ========================================
// VALIDATION HELPERS
// ========================================


function isValidEmail(email){

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
    );

}



function isValidPassword(password){

    return (
        password.length >= 6 &&
        /\d/.test(password)
    );

}

// ========================================
// STUDENTHUB AUTH SYSTEM
// ========================================


// Switch Login / Signup


const loginBox =
    document.getElementById("loginBox");


const signupBox =
    document.getElementById("signupBox");


const showSignup =
    document.getElementById("showSignup");


const showLogin =
    document.getElementById("showLogin");



if(showSignup){

    showSignup.addEventListener(
        "click",
        () => {

            loginBox.classList.add(
                "hidden"
            );

            signupBox.classList.remove(
                "hidden"
            );

        }
    );

}



if(showLogin){

    showLogin.addEventListener(
        "click",
        () => {

            signupBox.classList.add(
                "hidden"
            );

            loginBox.classList.remove(
                "hidden"
            );

        }
    );

}




// ========================================
// SIGN UP
// ========================================


const signupBtn =
    document.getElementById(
        "signupBtn"
    );


if(signupBtn){


    signupBtn.addEventListener(
        "click",
        () => {


            const name =
                document.getElementById(
                    "signupName"
                ).value.trim();



            const email =
                document.getElementById(
                    "signupEmail"
                ).value.trim();



            const password =
                document.getElementById(
                    "signupPassword"
                ).value;



            const confirm =
                document.getElementById(
                    "signupConfirm"
                ).value;




            if(!name || !email || !password){


            if(!isValidEmail(email)){

                 showMessage(
                    "signupMessage",
                    "Please enter a valid email",
                    "auth-error"
            );

             return;

            }


          if(!isValidPassword(password)){

                 showMessage(
                    "signupMessage",
                    "Password must be 6+ characters with a number",
                    "auth-error"
          );

            return;

          }

                 showMessage(
                   "signupMessage",
                   "Please fill all details",
                   "auth-error"
            );

                      return;

            }



            if(password !== confirm){

                 showMessage(
                    "signupMessage",
                    "Passwords do not match",
                    "auth-error"
            );

                      return;

            }



            const user = {

                name:name,

                email:email,

                password:password

            };



            localStorage.setItem(
                "studentHubUser",
                JSON.stringify(user)
            );



            localStorage.setItem(
                "isLoggedIn",
                "true"
            );



            localStorage.setItem(
                "studentName",
                name
            );



            showMessage(
                  "signupMessage",
                  "Account created successfully",
                  "auth-success"
            );



            window.location.replace(
                   "index.html"
            );


        }
    );

}





// ========================================
// LOGIN
// ========================================


const loginBtn =
    document.getElementById(
        "loginBtn"
    );



if(loginBtn){


    loginBtn.addEventListener(
        "click",
        () => {


            const email =
                document.getElementById(
                    "loginEmail"
                ).value.trim();



            const password =
                document.getElementById(
                    "loginPassword"
                ).value;


            if(!email || !password){

                showMessage(
                   "loginMessage",
                   "Please enter email and password",
                   "auth-error"
                );

                  return;

            }

            if(!isValidEmail(email)){

               showMessage(
                   "loginMessage",
                   "Please enter a valid email",
                   "auth-error"
               );

                 return;

            }




            const savedUser =
                JSON.parse(
                    localStorage.getItem(
                        "studentHubUser"
                    )
                );



            if(
                savedUser &&
                savedUser.email === email &&
                savedUser.password === password
            ){


                localStorage.setItem(
                    "isLoggedIn",
                    "true"
                );


                localStorage.setItem(
                    "studentName",
                    savedUser.name
                );


                window.location.href =
                    "index.html";


            }

            else{


                showMessage(
                     "loginMessage",
                     "Invalid email or password",
                     "auth-error"
                );


            }


        }
    );

}

// ========================================
// PASSWORD VISIBILITY
// ========================================

function setupPasswordToggle(
    inputId,
    buttonId
) {

    const input =
        document.getElementById(inputId);

    const button =
        document.getElementById(buttonId);

    if (!input || !button) {
        return;
    }

    button.addEventListener(
        "click",
        () => {

            if (input.type === "password") {

                input.type = "text";

                button.textContent = "🙈";

            } else {

                input.type = "password";

                button.textContent = "👁️";

            }

        }
    );
}


setupPasswordToggle(
    "loginPassword",
    "toggleLoginPassword"
);

setupPasswordToggle(
    "signupPassword",
    "toggleSignupPassword"
);

setupPasswordToggle(
    "signupConfirm",
    "toggleSignupConfirm"
);

// ========================================
// PASSWORD VISIBILITY
// ========================================


function setupPasswordToggle(
    inputId,
    buttonId
){


    const input =
        document.getElementById(
            inputId
        );


    const button =
        document.getElementById(
            buttonId
        );


    if(!input || !button){

        return;

    }



    button.addEventListener(
        "click",
        () => {


            if(input.type === "password"){


                input.type = "text";

                button.textContent =
                    "🙈";


            }
            else{


                input.type = "password";

                button.textContent =
                    "👁️";


            }


        }
    );


}



setupPasswordToggle(
    "loginPassword",
    "toggleLoginPassword"
);


setupPasswordToggle(
    "signupPassword",
    "toggleSignupPassword"
);


setupPasswordToggle(
    "signupConfirm",
    "toggleSignupConfirm"
);

// ========================================
// PASSWORD VISIBILITY TOGGLE
// ========================================


function passwordToggle(
    inputId,
    buttonId
){


    const input =
        document.getElementById(
            inputId
        );


    const button =
        document.getElementById(
            buttonId
        );


    if(!input || !button){

        return;

    }


    button.addEventListener(
        "click",
        () => {


            if(input.type === "password"){

                input.type = "text";

                button.textContent = " 👀";

            }

            else{

                input.type = "password";

                button.textContent = "👁";

            }


        }
    );

}



passwordToggle(
    "loginPassword",
    "toggleLoginPassword"
);


passwordToggle(
    "signupPassword",
    "toggleSignupPassword"
);


passwordToggle(
    "signupConfirm",
    "toggleSignupConfirm"
);