const baseUrl = 'https://api.github.com/users'
const repositoriesQuantity = 10
const eventQuantity = 10
const followersUrl = 'https://api.github.com/user/followers'
const followingUrl = 'https://api.github.com/user/following'
const forks = 'https://api.github.com/user/repositories/forks'
const starred = 'https://api.github.com/user/starred'
const watchers = 'https://api.github.com/user/repositories/watchers'
const language = 'https://api.github.com/user/repositories/language'

function getEventsUrl(username) {
    return `https://api.github.com/users/${username}/events`;
}

export { forks, starred, watchers, language }
export { followersUrl, followingUrl }
export { baseUrl, repositoriesQuantity, getEventsUrl, eventQuantity };