// gestion du formulaire d'inscription et enrégistrement des données//

const sign_up_form = document.querySelector(".sign_up_form");
const last_name = document.getElementById("last_name");
const first_name = document.getElementById("first_name");
const e_mail = document.getElementById("email");
const tel = document.getElementById("tel");
const password = document.getElementById("password");
const confirm_password = document.getElementById("confirm_password");
const error_message = document.querySelectorAll(".error_message");
const click_img_password = document.querySelector(".click_img_password");
const click_img_password_hide = document.getElementById(
  "click_img_password_hide"
);
const click_img_password_open = document.getElementById(
  "click_img_password_open"
);
const click_img_password_confirm = document.querySelector(
  ".click_img_password_confirm"
);
const click_img_password_confirm_hide = document.getElementById(
  "click_img_password_confirm_hide"
);
const click_img_password_confirm_open = document.getElementById(
  "click_img_password_confirm_open"
);
const form_sent = document.querySelector(".form_sent");

if (sign_up_form) {
  click_img_password.addEventListener("click", function () {
  if (password.type == "password") {
      password.type = "text";
      click_img_password_hide.style.display = "none";
      click_img_password_open.style.display = "block";
    } else {
      password.type = "password";
      click_img_password_hide.style.display = "block";
      click_img_password_open.style.display = "none";
    }
  });

  click_img_password_confirm.addEventListener("click", function () {
    if (confirm_password.type == "password") {
      confirm_password.type = "text";
      click_img_password_confirm_hide.style.display = "none";
      click_img_password_confirm_open.style.display = "block";
    } else {
      confirm_password.type = "password";
      click_img_password_confirm_hide.style.display = "block";
      click_img_password_confirm_open.style.display = "none";
    }
  });

  sign_up_form.addEventListener("submit", function (e) {
    e.preventDefault();
    form_validate = true;

    // gestion des erreurs dans le champ nom

    if (last_name.value == "") {
      error_message[0].textContent =
        "Champ obligatoire, Veuillez saisir votre nom";
      form_validate = false;
    } else {
      const letters_only = /^[a-zA-Zà-ÿ\s-]+$/;
      if (letters_only.test(last_name.value)) {
        error_message[0].textContent = "";
      } else {
        error_message[0].textContent =
          "ce champ ne peut contenir autres caractères que des lettres";
        form_validate = false;
      }
    }

    // gestion des erreurs dans le champ prénoms

    if (first_name.value == "") {
      error_message[1].textContent =
        "Champ obligatoire, Veuillez saisir votre prénoms";
      form_validate = false;
    } else {
      const letters_only = /^[a-zA-Zà-ÿ\s]+$/;
      if (letters_only.test(first_name.value)) {
        error_message[1].textContent = "";
      } else {
        error_message[1].textContent =
          "ce champ ne peut contenir autres caractères que des lettres";
        form_validate = false;
      }
    }

    // gestion des erreurs dans le champ e_mail

    if (e_mail.value == "") {
      error_message[2].textContent =
        "Champ obligatoire, Veuillez saisir votre E-mail";
      form_validate = false;
    } else {
      const type_e_mail = /^[a-zA-Z0-9]+@[a-z]+\.+[a-z]+$/;
      if (type_e_mail.test(e_mail.value)) {
        let users = [];
        if (localStorage.getItem("users")) {
          users = JSON.parse(localStorage.getItem("users"));
        }
        let existed_user = users.filter(
          (usr) => usr.user_mail == e_mail.value
        )[0];
        if (existed_user) {
          error_message[2].textContent =
            "Désolé ce email est déjà utilisé. essayer avec un autre";
          form_validate = false;
        } else {
          error_message[2].textContent = "";
        }
      } else {
        error_message[2].textContent =
          "Veuillez entrer un E-mail valide(nom_utilisateur@domaine.extension).";
        form_validate = false;
      }
    }

    // gestion des erreurs dans le champ Téléphone

    if (tel.value == "") {
      error_message[3].textContent =
        "Champ obligatoire, Veuillez saisir votre numéro de téléphone";
      form_validate = false;
    } else {
      const number_only = /^[0-9]+$/;
      if (
        !number_only.test(tel.value) ||
        tel.value.length < 10 ||
        tel.value.length > 10
      ) {
        error_message[3].textContent =
          "ce champ ne peut contenir obligatoirement 10 chiffres";
        form_validate = false;
      } else {
        error_message[3].textContent = "";
      }
    }

    //gestion des erreurs dans le champs password

    if (password.value == "") {
      error_message[4].textContent =
        "Champ obligatoire, Veuillez définir un mot de passe.";
      form_validate = false;
    } else {
      if (password.value.length < 8) {
        error_message[4].textContent =
          "Le mot de passe doit comprendre au moins huit caractères";
        form_validate = false;
      } else {
        error_message[4].textContent = "";
      }
    }

    //gestion des erreurs dans le champs confirm_password

    if (confirm_password.value == "") {
      error_message[5].textContent =
        "Champ obligatoire, Veuillez confirmer le mot de passe.";
      form_validate = false;
    } else {
      if (confirm_password.value != password.value) {
        error_message[5].textContent = "Mot de passe non identique";
        form_validate = false;
      } else {
        error_message[5].textContent = "";
      }
    }
    if (form_validate) {
      form_sent.style.display = "block";
      setTimeout(function () {
        form_sent.style.display = "none";
      }, 3000);

      const user = {
        user_mail: e_mail.value,
        user_password: password.value,
        connected: "false",
      };
      let users = [];
      let oldUsers = localStorage.getItem("users");
      if (oldUsers) {
        users = JSON.parse(oldUsers);
      }
      users.push(user);
      let userJSON = JSON.stringify(users);
      localStorage.setItem("users", userJSON);
      sign_up_form.reset();
    }
  });
}

// gestion de la page sigin_in

const sign_in_form = document.querySelector(".sign_in_form");
const sign_in_email = document.getElementById("sign_in_email");
const sign_in_password = document.getElementById("sign_in_password");
const click_sign_in_password = document.querySelector(
  ".click_sign_in_password"
);
const click_sign_in_password_hide = document.getElementById(
  "click_sign_in_password_hide"
);
const click_sign_in_password_open = document.getElementById(
  "click_sign_in_password_open"
);
const sign_in_error_message = document.querySelectorAll(
  ".sign_in_error_message"
);

if (sign_in_form) {
  click_sign_in_password.addEventListener("click", function () {
    if (sign_in_password.type == "password") {
      sign_in_password.type = "text";
      click_sign_in_password_hide.style.display = "none";
      click_sign_in_password_open.style.display = "block";
    } else {
      sign_in_password.type = "password";
      click_sign_in_password_hide.style.display = "block";
      click_sign_in_password_open.style.display = "none";
    }
  });

  sign_in_form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (sign_in_email.value == "") {
      sign_in_error_message[0].textContent =
        "Champ obligatoire, Veuillez saisir votre E-mail";
    } else {
      sign_in_error_message[0].textContent = "";
    }

    if (sign_in_password.value == "") {
      sign_in_error_message[1].textContent =
        "Champ obligatoire, Veuillez saisir votre mot de passe";
    } else {
      let users = [];
      if (localStorage.getItem("users")) {
        const stored_users = localStorage.getItem("users");
        users = JSON.parse(stored_users);
      }

      if (users.length == 0) {
        sign_in_error_message[1].textContent =
          "E-mail ou mot de passe incorrect";
        return;
      }
      let existed_user = users.filter(
        (usr) => usr.user_mail == sign_in_email.value
      )[0];
      if (
        existed_user &&
        sign_in_password.value == existed_user.user_password
      ) {
        existed_user.connected = "true";
        localStorage.setItem("users", JSON.stringify(users));
        window.location.href = "http://127.0.0.1:5500/welcome.html";
      } else {
        sign_in_error_message[1].textContent =
          "E-mail ou mot de passe incorrect";
      }
    }
  });
}

// gestion de log out//

const log_out_link = document.querySelector(".log_out_link");
if (log_out_link) {
  log_out_link.addEventListener("click", function () {
    let users = [];
    if (localStorage.getItem("users")) {
      users = JSON.parse(localStorage.getItem("users"));
    }
    let userConnected = users.filter((usr) => usr.connected == "true")[0];
    userConnected.connected = "false";
    localStorage.setItem("users", JSON.stringify(users));
    window.location.href = "http://127.0.0.1:5500/index.html";
  });
}
