// ========================================
// INDEX PAGE AUTH PROTECTION
// ========================================


const isLoggedIn =
    localStorage.getItem(
        "isLoggedIn"
    );


if(isLoggedIn !== "true"){

    window.location.href =
        "auth.html";

}