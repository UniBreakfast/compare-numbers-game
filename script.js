const config = {
  min: -100,
  max: 100,
  precision: 2,
  floatProbability: 0.3,
  negativeProbability: 0.3,
  matchProbability: 0.1,

  min: 0,
  max: 14,
  precision: 0,
  floatProbability: 0,
  negativeProbability: 0,
  matchProbability: 0.3,
}
const [leftItem, rightItem] = document.querySelectorAll('.left, .right')
const choiceBtn = document.querySelector('.choice')
const [choiceDialog, correctDialog, wrongDialog] = document.querySelectorAll('dialog')

start()

async function start() {
  while (true) {
    askNewCompare()

    await letUserChoose()
    await showResult()
  }
}

function askNewCompare() {
  const [num1, num2] = getRandomNumbers()
  
  setNumber(leftItem, num1)
  setNumber(rightItem, num2)
  resetChoices()
}

function getRandomNumbers() {
  const num1 = getRandomNumber()
  const isMatch = Math.random() < config.matchProbability
  const num2 = isMatch ? num1 : getRandomNumber()
  
  return [num1, num2]
}

function setNumber(item, number) {
  const [visual, output] = item.querySelectorAll('.visual, .number')
  
  visual.innerHTML = Number.isInteger(number) && number < 15 && number > 0 
    ? '<li></li>'.repeat(number)
    : ''
  output.value = number
}

function resetChoices() {
  choiceBtn.disabled = false
  choiceBtn.textContent = '?'
}

function rnd(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min)
}

function getRandomNumber() {
  const { 
    min, max, precision, negativeProbability, floatProbability 
  } = config
  const isNegative = Math.random() < negativeProbability
  const isFloat = Math.random() < floatProbability

  let number = isNegative ? rnd(min, max) : rnd(Math.max(min, 0), max)
  
  if (isFloat) {
    let digits = ''

    for (let i = 0; i < precision; i++) {
      digits += rnd(0, 9)
    }

    number += `.${digits}`
  }
  
  return number
}

function letUserChoose() {
  return new Promise(resolve => {
    
    choiceBtn.onclick = () => {
      choiceBtn.disabled = true
      choiceDialog.showModal()

      choiceDialog.onclick = e => {
        const btn = e.target.closest('button')
        
        if (!btn) return

        choiceBtn.textContent = btn.textContent
        
        choiceDialog.close()
        
        resolve()
      }

      choiceDialog.onkeydown = e => {
        e.preventDefault()
      }
    }
  })
}

function showResult() {
  return new Promise(resolve => {
    const num1 = Number(leftItem.querySelector('.number').value)
    const num2 = Number(rightItem.querySelector('.number').value)
    const choice = choiceBtn.textContent.trim()
    
    if (
      num1 < num2 && choice == '<' ||
      num1 > num2 && choice == '>' ||
      num1 == num2 && choice == '='
    ) {
      correctDialog.showModal()
    } else {
      wrongDialog.showModal()
    }

    correctDialog.onclick = () => {
      correctDialog.close()
      resolve()
    }

    wrongDialog.onclick = () => {
      wrongDialog.close()
      resolve()
    }

    correctDialog.onkeydown = wrongDialog.onkeydown = e => {
      e.preventDefault()
    }
  })
} 
