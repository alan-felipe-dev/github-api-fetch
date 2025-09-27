import { getUser } from './services/user.js'
import { getRepositories } from './services/repositories.js'
import { getEvents } from './services/event.js'
import { user } from './objects/user.js'
import { screen } from './objects/screen.js'

document.getElementById('btn-search').addEventListener('click', () => {
    const userName = document.getElementById('input-search').value

    if(userName.length === 0) {
        alert("Preencha o campo com o nome do usuário do GitHub")
        return
    }

    if(validateEmptyInput(userName)) return
    getUserData(userName)
})

document.getElementById('input-search').addEventListener('keyup', (e) => {
    const userName = e.target.value
    const key = e.which || e.keyCode
    const isEnterKeyPressed = key === 13

    if(isEnterKeyPressed) {
        getUserData(userName)
        if(validateEmptyInput(userName)) return
    }

    if(userName.length === 0) {
        alert("Preencha o campo com o nome do usuário do GitHub")
        return
    }
})

function validateEmptyInput(userName) {
    if(userName.length === 0) {
        alert("Preencha o campo com o nome do usuário do GitHub")
        return true
    }
}

 async function getUserData(userName) {
    const userResponse = await getUser(userName)
    const repositoriesResponses = await getRepositories(userName)
    const events = await getEvents(userName)

    if(userResponse.message === "Not Found") {
        screen.renderNotFound()
        return
    }

    user.setInfo(userResponse)
    user.setRepositories(repositoriesResponses)
    user.setEvents(events)

    screen.renderUser(user)
}