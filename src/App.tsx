import {  createSignal, Show } from "solid-js";
import Form from "./Form";
import Header from "./Header";

type resultsLayout = {
  good: number,
  all: number
}

const [quizStatus, setQuizStatus] = createSignal(false);
const [showDialog, setShowDialog] = createSignal(false);
const [results, setResults] = createSignal<resultsLayout>({
  good: 0,
  all: 0
});

function App() {

  return (
    <div id="app" class="absolute h-full w-full bg-[#1b1b1f]">
      <Header quizStatus={quizStatus()} />
      <Form setQuizStatus={setQuizStatus} setShowDialog={setShowDialog} setResults={setResults} />
      <ResultDialog show={showDialog()} />
    </div>
  )
}

function ResultDialog(props: {show: boolean}) {
  return (
    <Show when={props.show}>
      <div class="absolute isolate inset-0 w-full h-full z-20 flex bg-[#00000071]">
        <div class="m-auto h-[80%] w-[80%] bg-[#1b1b1f] shadow-[0_0_0_15px_#0e970e,0_0_0_25px_#0e8b0e] flex">
          <div class="m-auto text-white text-center">
            <p class="mb-[10px] text-[2.5rem]">Results</p>
            <p class="mb-[10px]">{results().good + '/' + results().all}</p>
            <button id="close-btn" class="cursor-pointer rounded-[7px] outline-0 basis-[6%] px-[20px]" on:click={() => setShowDialog(false)}>close</button>
          </div>
        </div>
      </div>
    </Show>
  )
}

export default App;
