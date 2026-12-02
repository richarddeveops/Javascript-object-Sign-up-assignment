let registeredUsers = JSON.parse(localStorage.getItem("info")) || [];

const signIn = () => {
  let email = document.getElementById("signinEmail").value.trim();
  let password = document.getElementById("signinPassword").value.trim();
  let signinError = document.getElementById("signinErrorMsg");

  if (email === "" || password === "") {
    signinError.innerText = "Please enter your email and password.";
    signinError.style.display = "block";
    setTimeout(() => {
      signinError.style.display = "none";
    }, 10000);
  } else {
    const found = registeredUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      signinError.innerText = "Invalid email or password.";
      signinError.style.display = "block";
      setTimeout(() => {
        signinError.style.display = "none";
      }, 10000);
    } else {
      localStorage.setItem("currentUser", JSON.stringify(found));
      alert(`Welcome back, ${found.firstName}!`);

      document.getElementById("signinEmail").value = "";
      document.getElementById("signinPassword").value = "";

      window.location.href = "dashboard.html";
    }
  }
};




/* let userInfo = JSON.parse(localStorage.getItem('info'))|| []

const signUp = () => {
  let firstName = document.getElementById("firstName").value.trim();
  let lastName = document.getElementById("lastName").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  if (firstName === "" || lastName === "" || email === "" || password === "") {
    errorMsg.style.display = "block";
    setTimeout(() => {
      errorMsg.style.display = "none";
    }, 10000);
  } else {
    let user = {
      firstName,
      lastName,
      email,
      password,
    };
    userInfo.push(user);
    localStorage.setItem('info',  JSON.stringify(userInfo))
    displayUser()
    console.log(userInfo);
    
    document.getElementById('firstName').value = ''
    document.getElementById('lastName').value = ''
    document.getElementById('email').value = ''
    document.getElementById('password').value = ''
  }
}

const displayUser =() =>{
  document.getElementById('display').innerHTML = ''
  for (let index = 0; index < userInfo.length; index++) {
    const element = userInfo[index];
    document.getElementById('display').innerHTML += `
    <article style="margin-bottom: 12px; padding: 16px; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 14px; background: rgba(15, 18, 25, 0.42); box-shadow: inset 0 1px rgba(255, 255, 255, 0.06); backdrop-filter: blur(16px) saturate(150%); -webkit-backdrop-filter: blur(16px) saturate(150%);">
      <h4 style="margin: 0 0 10px; padding: 0; border: 0; color: #c4b8ff; background: transparent; font-size: 11px; font-weight: 650; letter-spacing: 0.08em; text-transform: uppercase;">Account ${index + 1}</h4>
      <p style="margin: 0 0 5px; padding: 0; border: 0; color: #f8fafc; background: transparent; font-size: 14px; font-weight: 600;">${element.firstName}</p>
      <p style="margin: 0 0 14px; padding: 0; border: 0; border-radius: 0; color: #94a3b8; background: transparent; font-size: 13px;">${element.lastName}</p>
      <button style="padding: 8px 13px; border: 1px solid rgba(248, 113, 113, 0.3); border-radius: 9px; color: #fecaca; background: rgba(127, 29, 29, 0.22); font: inherit; font-size: 12px; font-weight: 600; cursor: pointer;" onclick="deleteButton(${index})">Delete</button>
    </article>`
  }
}

const deleteButton=(index)=>{
  let check = confirm('Are you sure you want to delete?')
  if(!check){
    localStorage.setItem('info', JSON.stringify(userInfo));
    displayUser();
  }else{
    userInfo.splice(index, 1);
    localStorage.removeItem('info');
    localStorage.setItem('info', JSON.stringify(userInfo));
    displayUser();
  }
}

displayUser() */