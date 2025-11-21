import { createEffect, createSignal } from "solid-js";



type questionLayout = {
    question: string,
    answer: number | string
}

type quizLayout = {
    number: number,
    topic: string,
    questions: Array<questionLayout>
}

let questionIndex: number = 0;
let endNumber: number = 5;
let good: number = 0;
let questionsArray: Array<questionLayout> = [];
const [question, setQuestion] = createSignal<questionLayout>(
    {
        question: 'question?',
        answer: 0
    }
);
const [quizStatus, setQuizStatus] = createSignal(false);
const [showDialog, setShowDialog] = createSignal(false);

function handleFormSubmit(e: Event): void
{
    e.preventDefault();

    const textInput = document.querySelector<HTMLInputElement>('#text-input');

    if (questionIndex < endNumber)
    {
        if (textInput!.value == questionsArray[questionIndex].answer) {
            good++;
        }

        questionIndex++;

        setQuestion(questionsArray[questionIndex]);
    }
    if (questionIndex === endNumber - 1) {
        setQuizStatus(false);
    }

    if (questionIndex === endNumber)
    {
        setShowDialog(true);
    }
}

function handleInputChange(e: Event): void {
    const input = e.target as HTMLInputElement;
    const files = input.files;
    if (files!.length > 0 && files !== null)
    {
        const file = files[0];
        const reader = new FileReader();
        const submitBtn = document.querySelector<HTMLInputElement>('#submit-btn');
        reader.onload = (e) => {
            const stringFile = e.target!.result!.toString();
            const quiz: quizLayout = JSON.parse(stringFile);
            questionsArray = Array.from(quiz.questions);
            submitBtn!.disabled = false;
            questionIndex = 0;
            good = 0;
            endNumber = quiz.number;
            setQuestion(questionsArray[questionIndex]);
            setQuizStatus(true)
        };
        reader.readAsText(file);
    }
}

function Form(props: {setQuizStatus: Function, setShowDialog: Function, setResults: Function})
{
    createEffect(() => {
        if (quizStatus()) {
            props.setQuizStatus(true);
        } else {
            props.setQuizStatus(false);
        }

        if (showDialog())
        {
            props.setShowDialog(true);
            setShowDialog(false);
        }

        props.setResults({
            good: good,
            all: endNumber
        })
    }, );

    return (
        <div class="relative top-[25px] h-[calc(100%-25px)]">
            <input id="file-btn" class="relative cursor-pointer float-right" type="file" value="Load quiz file" accept=".json" on:change={handleInputChange} />
            <form class="absolute flex flex-col text-white w-[40%] h-[80%] justify-baseline left-[20px] top-[20px] gap-[17px]" on:submit={e => handleFormSubmit(e)}>
                <p class="text-[1.3rem] h-auto">{question().question}</p>
                <input id="text-input" class="bg-white rounded-[7px] outline-0 text-black basis-[5%] px-[7px]" type="text" placeholder="Answer..." required />
                <input id="submit-btn" class="cursor-pointer rounded-[7px] outline-0" type="submit" value="Submit" disabled />
            </form>
        </div>
    )
}

export default Form