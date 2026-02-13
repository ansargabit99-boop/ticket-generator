const file = document.getElementById('avatar')
const namee = document.querySelector('.name')
const email = document.querySelector('.email')
const git = document.querySelector('.git')
const generateButton = document.querySelector('.Generate')

generateButton.addEventListener('click',()=>{
    const image = file.files[0]
    const url = URL.createObjectURL(image)
    const fullname = namee.value
    const adress = email.value
    const gitAdd = git.value
    document.querySelector('main').innerHTML = `<div class="ticket-page">
  <div class="logo">
    <span class="logo-icon"></span>
    <span class="logo-text">Coding Conf</span>
  </div>

  <h1 class="title">
    Congrats, <span>${fullname}</span>!<br />
    Your ticket is ready.
  </h1>

  <p class="subtitle">
    We've emailed your ticket to
    <span>${adress}</span> and will send updates in
    the run up to the event.
  </p>

  <div class="ticket">
    <div class="ticket-left">
      <div class="ticket-header">
        <span class="ticket-logo"></span>
        <span class="ticket-name">Coding Conf</span>
      </div>

      <p class="ticket-date">Jan 31, 2025 / Austin, TX</p>

      <div class="ticket-user">
        <img class="avatar" src="${url}">
        <div>
          <p class="user-name">${fullname}</p>
          <p class="user-handle">@${gitAdd}</p>
        </div>
      </div>
    </div>

    <div class="ticket-right">
      <span class="ticket-code">#01609</span>
    </div>
  </div>
</div>
`
})