import { createEffect, createSignal } from "solid-js";

const [startTime, setStartTime] = createSignal(Date.now())
const [timer, setTimer] = createSignal(Date.now() - startTime());
let intervalId: number;

function Header(props: {quizStatus: boolean})
{
    createEffect(() => {
        if (props.quizStatus) {
            setStartTime(Date.now());
            intervalId = setInterval(() => setTimer(Math.floor((Date.now() - startTime())/1000)), 1);
        } else {
            setTimer(0);
            clearInterval(intervalId);
        }
    })
    

    return (
        <header class="relative h-[60px] bg-[#10a910] shadow-[0_15px_0_#0e970e,0_25px_0_#0e8b0e] items-center flex px-[10px] text-white">
            <span class="text-[2rem]">Quiz</span>
            <span class="ml-auto">{timer()}</span>
        </header>
    )
}

export default Header;