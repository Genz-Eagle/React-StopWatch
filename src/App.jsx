import {useState} from 'react';

function App(){

  const [time, setTime] = useState({ms:0, sec:0, min:0, hr:0})
  const [status, setStatus] = useState('');

  const start = () => {
    myfun();
    setStatus(setInterval(myfun, 10))
  }
  const pause = () => {
    clearInterval(status)
  }
  const restart = () => {
    clearInterval(status)
    setTime({ms:0, sec:0, min:0, hr:0})
  }
  let upms = time.ms;
  let upsec = time.sec;
  let upmin = time.min;
  let uphr = time.hr;

  const myfun = () => {
    if(upms === 100){
      upsec++
      upms = 0
    }
    if(upsec === 60){
      upmin++
      upsec = 0
    }
    if(upmin === 60){
      uphr++
      upmin = 0
    }
    upms++
    return setTime({hr:uphr, min:upmin, sec:upsec, ms:upms});
  }

  return (
    <>
    <div className=" m-50">
      <h1 className="text-4xl font-semibold m-5" >{time.hr+" : "+time.min+" : "+time.sec+" : "+time.ms}</h1>
      <div className="flex gap-4 items-center">
        <button className="bg-green-700 p-2 rounded text-2xl font-semi-bold" onClick={start} >Start</button>
        <button className="bg-red-700 p-2 rounded text-2xl font-semi-bold" onClick={pause} >Pause</button>
        <button className="bg-yellow-700 p-2 rounded text-2xl font-semi-bold" onClick={restart} >Restart</button>
      </div>
    </div>
    </>
  )
}

export default App;