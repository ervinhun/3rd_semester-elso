import './App.css'

function App() {
    const isTrue = true
    const myNumbers: number[] = [1, 3, 9, 4, 15]
    const myNumbersToRender: number[] = [1, 2, 3, 4, 5]

    return (
        <>
            <div id="app">
                Hello World!
            </div>
            {
                myNumbers.map((num: number, index: number) => {
                    if (myNumbersToRender.includes(num)) {
                    console.log(index);
                    return <div key={num}>{num}</div>;
                }
                    return null;
                })
            }
        </>
    )
}

export default App
