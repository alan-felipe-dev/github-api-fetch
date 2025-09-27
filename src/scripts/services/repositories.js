import { baseUrl, repositoriesQuantity } from '../variables.js'
import { forks, starred, watchers, language } from '../variables.js'

async function getRepositories(userName) {
    const response = await fetch(`${baseUrl}/${userName}/repos?per_page=${repositoriesQuantity}`)
    return await response.json()
}

async function getAvaliations(userName) {
    const response = await fetch(`${userName}/${forks}/${starred}/${watchers}/${language}`)
    return await response.json()
}

export { getRepositories, getAvaliations }