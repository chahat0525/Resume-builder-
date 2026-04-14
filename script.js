function saveData() {
    localStorage.setItem("name", name.value);
    localStorage.setItem("email", email.value);
    localStorage.setItem("phone", phone.value);
    localStorage.setItem("address", address.value);
    localStorage.setItem("skills", skills.value);
    localStorage.setItem("education", education.value);
    localStorage.setItem("experience", experience.value);
    localStorage.setItem("achievements", achievements.value);

    window.location.href = "resume.html";
}

window.onload = function () {
    if (document.getElementById("r_name")) {
        r_name.innerText = localStorage.getItem("name");
        r_email.innerText = "Email: " + localStorage.getItem("email");
        r_phone.innerText = "Phone: " + localStorage.getItem("phone");
        r_address.innerText = "Address: " + localStorage.getItem("address");
        r_skills.innerText = localStorage.getItem("skills");
        r_education.innerText = localStorage.getItem("education");
        r_experience.innerText = localStorage.getItem("experience");
        r_achievements.innerText = localStorage.getItem("achievements");
    }
};