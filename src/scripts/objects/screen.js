const screen = {
    userProfile: document.querySelector('.profile-data'),
    renderUser(user) {
        this.userProfile.innerHTML = `<div class="info"><img src="${user.avatarUrl}" alt="foto de perfil do usuário" />
                                            <div class="data">
                                                <h1>${user.name ?? 'Não possui nome cadastrado 😢'}</h1>
                                                <p>${user.bio ?? 'Não possui bio cadastrada 😢'}</p>
                                                <p>${user.followers} <span class="follow">SEGUIDORES</span></p>
                                                <p>${user.following} <span class="follow">SEGUINDO</span></p>
                                            </div>
                                      </div>`

        let repositoriesItens = ""
        user.repositories.forEach(repo => repositoriesItens += `<li><a href="${repo.html_url}" target="_blank">${repo.name}
                                                                        <div class="avaliations">
                                                                            <span class="emojis"> 🍴 ${repo.forks ?? 'Sem forks'}</span>
                                                                            <span class="emojis"> ⭐ ${repo.stargazers_count ?? 'Sem estrelas'}</span>
                                                                            <span class="emojis"> 👀 ${repo.watchers ?? 'Sem watchers'}</span>
                                                                            <span class="emojis"> 👨‍💻 ${repo.language ?? 'Sem linguagem'}</span>
                                                                        </div>
                                                                    </a>
                                                                </li>`)

        if (user.repositories.length > 0) {
            this.userProfile.innerHTML += `<div class="repositories">
                                                <h2>Repositórios</h2>
                                                <ul>${repositoriesItens}</ul>
                                            </div>`
        }

        let eventsItens = ""

        user.events.forEach(element => {
            if (element.type === 'PushEvent') {
                eventsItens += `<li>
                                    <h3>${element.repo.name}</h3>
                                    <p> -- ${element.payload.commits[0].message} </p>
                                </li>`
            }else {
                eventsItens += `<li>
                                    <h3>${element.repo.name}</h3>
                                    <p> -- Criando um ${element.payload.ref_type} </p>
                                </li>`
            }
        })

        if (user.events.length > 0) {
            this.userProfile.innerHTML += `<div class="events">
                                                <h2>Eventos</h2>
                                                <ul>${eventsItens}</ul>
                                            </div>`
        }
    },

    renderNotFound(repositoriesItens) {
        this.userProfile.innerHTML = "Usuário não encontrado"
    }
}

export { screen }