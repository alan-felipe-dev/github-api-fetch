import { followersUrl, followingUrl } from '../variables.js'

async function getFollowers(userName) {
    const response = await fetch(`${userName}/${followersUrl}/${followingUrl}`)
    return await response.json()
}

export { getFollowers }