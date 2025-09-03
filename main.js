const questionBoxes = document.querySelectorAll(".question_box")
const restartBtn = document.querySelector(".btn.restart")
const submitBtn = document.querySelector(".btn.submit")
const scoreDiv = document.querySelector(".score")
const numerator = scoreDiv.querySelector(".numerator")

let score = 0
const questions = [
     {
        question: "What is the capital of Australia?",
        choices: [
            {
                answer: "Sydney",
                correct: false
            },
            {
                answer: "Melbourne",
                correct: false
            },
            {
                answer: "Canberra",
                correct: true
            },
            {
                answer: "Brisbane",
                correct: false
            }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        choices: [
            {
                answer: "Earth",
                correct: false
            },
            {
                answer: "Mars",
                correct: true
            },
            {
                answer: "Jupiter",
                correct: true
            },
            {
                answer: "Venus",
                correct: false
            }
        ]
    },
    {
        question: "Who won the Academy Award for Best Actress in 2023?",
        choices: [
            {
                answer: "Cate Blanchett",
                correct: false
            },
            {
                answer: "Michelle Yeoh",
                correct: true
            },
            {
                answer: "Jennifer Lawrence",
                correct: false
            },
            {
                answer: "Emma Stone",
                correct: false
            }
        ]
    },
    {
        question: "Which pop star is known as the “Queen of Pop”?",
        choices: [
            {
                answer: "Madonna",
                correct: true
            },
            {
                answer: "Lady Gaga",
                correct: false
            },
            {
                answer: "Beyoncé",
                correct: false
            },
            {
                answer: "Britney Spears",
                correct: false
            }
        ]
    },
    {
        question: "In which year did the Titanic sink?",
        choices: [
            {
                answer: "1905",
                correct: false
            },
            {
                answer: "1910",
                correct: false
            },
            {
                answer: "1912",
                correct: true
            },
            {
                answer: "1915",
                correct: false
            }
        ]
    },
     {
        question: "What is the capital of Australia?",
        choices: [
            {
                answer: "Sydney",
                correct: false
            },
            {
                answer: "Melbourne",
                correct: false
            },
            {
                answer: "Canberra",
                correct: true
            },
            {
                answer: "Brisbane",
                correct: false
            }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        choices: [
            {
                answer: "Earth",
                correct: false
            },
            {
                answer: "Mars",
                correct: true
            },
            {
                answer: "Jupiter",
                correct: true
            },
            {
                answer: "Venus",
                correct: false
            }
        ]
    },
    {
        question: "Who won the Academy Award for Best Actress in 2023?",
        choices: [
            {
                answer: "Cate Blanchett",
                correct: false
            },
            {
                answer: "Michelle Yeoh",
                correct: true
            },
            {
                answer: "Jennifer Lawrence",
                correct: false
            },
            {
                answer: "Emma Stone",
                correct: false
            }
        ]
    },
    {
        question: "Which pop star is known as the “Queen of Pop”?",
        choices: [
            {
                answer: "Madonna",
                correct: true
            },
            {
                answer: "Lady Gaga",
                correct: false
            },
            {
                answer: "Beyoncé",
                correct: false
            },
            {
                answer: "Britney Spears",
                correct: false
            }
        ]
    },
    {
        question: "In which year did the Titanic sink?",
        choices: [
            {
                answer: "1905",
                correct: false
            },
            {
                answer: "1910",
                correct: false
            },
            {
                answer: "1912",
                correct: true
            },
            {
                answer: "1915",
                correct: false
            }
        ]
    }
]


restartBtn.style.display = "none"


questionBoxes.forEach((box, ind) => {    
    const header = box.querySelector(".question")
    const options = box.querySelector(".options")

    fillquiz(questions, header, options, ind)

})

submitBtn.addEventListener("click", () => {calculate(questions)})
restartBtn.addEventListener("click", restartQuiz)

function fillquiz(questions, header, listContainer, index) {

    const currentQuestion = questions[index]

    header.textContent = currentQuestion.question

    currentQuestion.choices.forEach((o, i) => {
        const inputField = document.createElement("div")
        inputField.className = "input_field"

        const inputEl = document.createElement("input")
        inputEl.className = "inp"
        inputEl.type = "radio"
        inputEl.id = `sel${i + 1}`
        inputEl.name = `q${index + 1}`
        inputEl.value = o.answer
        inputEl.dataset.correct = o.correct

        const label = document.createElement("label")
        label.htmlFor = `sel${i + 1}`
        label.textContent = o.answer


        inputField.insertAdjacentElement("afterbegin", inputEl)
        inputField.insertAdjacentElement("beforeend", label)
        listContainer.insertAdjacentElement("beforeend", inputField)
    })


}

function calculate(questions) {
    
    questions.forEach((quest, i) => {
        const questionBox = questionBoxes[i]
        const options = document.querySelectorAll(".options")[i]
        const choices = quest.choices
        const inputs = options.querySelectorAll(".input_field .inp")

        const resultDiv = document.createElement("div")
        resultDiv.className = "result"

        const checkedInput = [...inputs].some(inp => inp.checked)
        if (!checkedInput) {
            console.log("INVALID")
            resultDiv.textContent = "INCORRECT (DID NOT ANSWER)"
            resultDiv.classList.add("incorrect")


            questionBox.insertAdjacentElement("afterbegin", resultDiv)

            return
        }


        
        choices.forEach((o, ind) => {
            const selectionInput = options.querySelectorAll(".input_field")[ind].querySelector("input")
            const selectionLabel = options.querySelectorAll(".input_field")[ind].querySelector("label")

            
            if (selectionInput.checked && o.correct) {
                resultDiv.textContent = "CORRECT"
                resultDiv.classList.add("correct")
                score++
                selectionLabel.style.color = "hsl(120, 100%, 25%)"
                selectionLabel.style.textDecoration = "underline"

            } else if (selectionInput.checked && !o.correct) {
                console.log("FALSE!!!")
                resultDiv.textContent = "INCORRECT"
                resultDiv.classList.add("incorrect")
            }

        })


        questionBox.insertAdjacentElement("afterbegin", resultDiv)
        
        
    })


    const finalScore = score * 10
    
    
    submitBtn.style.display = "none"
    restartBtn.style.display = "block"
    numerator.textContent = finalScore
    
    if (finalScore > 70) {
        scoreDiv.classList.add("fail")
    } else if (finalScore >= 70) {
        scoreDiv.classList.add("pass")
    }

}

function restartQuiz() {
    console.log("ACTIVE")

    questionBoxes.forEach(box => {
        const inputFields = box.querySelectorAll(".input_field")


        if (box.querySelector(".result")) {
            box.querySelector(".result").remove()
        }

        inputFields.forEach(field => {

            const input = field.querySelector("input")
            const label = field.querySelector("label")

            if (input.checked) {
                input.checked = false
            }

            label.style.color = "black"
            label.style.textDecoration = "none"
            numerator.textContent = 0


            if (scoreDiv.classList.contains("fail")) {
                scoreDiv.classList.remove("fail")
            } else if (scoreDiv.classList.contains("pass")) {
                scoreDiv.classList.remove("pass")
            }

    

        })

    })

    submitBtn.style.display = "block"
    restartBtn.style.display = "none"


}