// export function here
const fortunes = require('./fortunes.json')

const getFortune = () => {
    const index = Math.floor(Math.random() * 10)
    return fortunes[index]
} 

module.exports = getFortune
