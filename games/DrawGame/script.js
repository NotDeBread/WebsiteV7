function getNameColor() {
    let colorPicked = false
    while(!colorPicked) {
        const values = [DeBread.randomNum(0,255),DeBread.randomNum(0,255),DeBread.randomNum(0,255)]
        let totalValue = 0
        for(const value of values) {totalValue += value}
    
        if(totalValue > 150 && totalValue < 400) {
            colorPicked = true
            return `rgb(${values[0]},${values[1]},${values[2]})`
        }
    }
}

document.querySelectorAll('.shakeyText').forEach(elem => {
    const text = elem.innerText
    elem.innerHTML = ''
    elem.style.display = 'flex'

    for(char of text) {
        const span = document.createElement('div')
        span.innerText = char
        span.classList.add('shakeyTextSpan')

        if(char === ' ') {
            span.style.width = '10px'
        }

        elem.append(span)
    }
})

setInterval(() => {
    document.querySelectorAll('.shakeyTextSpan').forEach(elem => {
        addStyles(elem, {
            translate: `${DeBread.randomNum(-2,2,5)}px ${DeBread.randomNum(-2,2,5)}px`,
            rotate: `${DeBread.randomNum(-2,2,5)}deg`
        })
    })
}, 500);

let selectedMenu = 'main'
function switchMenu(targetMenu) {
    if(selectedMenu !== targetMenu) {
        const currentMenu = doge(`menu-${selectedMenu}`)
        const nextMenu = doge(`menu-${targetMenu}`)
        selectedMenu = targetMenu
    
        addStyles(nextMenu, {
            transition: 'none',
            translate: '100dvw 0',
            pointerEvents: 'unset'
        })
    
        addStyles(currentMenu, {
            translate: '-100dvw 0',
            pointerEvents: 'none'
        })
    
        setTimeout(() => {
            nextMenu.style.transition = 'translate ease-in-out 500ms'
            requestAnimationFrame(() => {
                addStyles(nextMenu, {
                    translate: '0 0'
                })
            })
        }, 500);
    }
}

doge('namesInput').addEventListener('change', updateRoster)
doge('namesInput').addEventListener('keyup', updateRoster)
doge('namesInput').addEventListener('keypress', updateRoster)
let players = []
function updateRoster() {
    doge('roster').innerHTML = ''
    if(doge('namesInput').value.length > 0) {
        const string = doge('namesInput').value
        const list = string.split(',').map(string => string.trim()).filter(Boolean)
        players = list

        for(const item of list) {
            const player = document.createElement('player')
            addStyles(player, {
                display: 'flex',
                justifyContent: 'space-between'
            })

            player.innerHTML = `
                <div>${item}</div>
                <div style="background-color: ${getNameColor()}; width: 5px; height; 100%;"></div>
            `

            doge('roster').append(player)
        }

        doge('rosterCount').innerHTML = `${list.length} Players ${list.length % 2 === 0 ? '':'<span style="color: yellow;">!</span>'}`
    } else {
        doge('roster').innerHTML = `<div><em>No players!</em></div>`
    }
} updateRoster()

function startGame() {
    doge('startButton').style.animation = 'none'
    requestAnimationFrame(() => {
        doge('startButton').style.animation = 'pulse 250ms ease-out 1 forwards'
    })

    switchMenu('game')

    setTimeout(() => {
        doge('game').style.height = '100px'
        doge('partLabel').innerText = 'Matchmaking'
        
        setTimeout(() => {
            doge('partCount').style.opacity = '0'
            doge('partCounterContainer').style.height = '25px'
            doge('game').style.height = '225px'

            setTimeout(() => {
                doge('matchmakingContainer').style.opacity = '1'
                matchmake(players)
            }, 1000);
        }, 2500);
    }, 1000);
}

function matchmake(list) {
    //Animation
    doge('matchmakingCenter').querySelector('div').style.animation = 'none'
    requestAnimationFrame(() => {
        doge('matchmakingCenter').querySelector('div').style.animation = 'matchmakingCenterGrow 1s ease-in-out 1 forwards'
    })

    doge('matchmakingLeft').innerHTML = ''
    doge('matchmakingRight').innerHTML = ''
    //Left list
    for(let i = 0; i < 50; i++) {
        const div = document.createElement('div')
        div.innerText = list[DeBread.randomNum(0,list.length-1)]
        doge('matchmakingLeft').append(div)
    }

    //Right list
    for(let i = 0; i < 50; i++) {
        const div = document.createElement('div')
        div.innerText = list[DeBread.randomNum(0,list.length-1)]
        doge('matchmakingRight').append(div)
    }
}