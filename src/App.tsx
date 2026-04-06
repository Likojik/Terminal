import { useState, useRef, type JSX } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState<(string | JSX.Element)[]>([]);
  const inputheck = useRef<HTMLInputElement>(null);
  const todo = <><a className='textComm2' href="https://github.com/Likojik/TODO-LIST">[TODO list (React)]</a></>;
  const sendData = () => {
    const vhod = inputheck.current?.value || "";
    if (vhod == ".help"){
      setData(old => [...old, "<Список команд>", "<.info> - Информация о терминале", "<.projects> - Список проектов", "<.clear> - Очистить чат", "/////////////////////////////////////////////"]);
    }
    if (vhod == ".info"){
      setData(old => [...old, "<Информация о терминале>", "<В этом терминале любой желающий может ознакомиться с моими проектами. Терминал будет неоднократно обновляться и пополняться моими будущими проектами. (Likojik)>", "/////////////////////////////////////////////"]);
    }
    if (vhod == ".projects"){
      setData(old => [...old, "<Список проектов>", todo, "/////////////////////////////////////////////"]);
    }
    if (vhod == ".clear"){
      setData([]);
    }
  }
  return (
    <>
    <h1 className='Terminal'>Likojik Terminal</h1>
    <div className='mainmenu'>
      <input ref={inputheck} onChange={sendData} placeholder='.help - помощь' className='inputheck inputanim' type="text" />
      {data.map((block, i) => (
        <p key={i} className='textComm'>{block}</p>
      ))}
      <div className='niz'>
        <p>
          <a className='textComm2' href="https://github.com/Likojik">Github</a>
        </p>
      </div>
    </div>
    </>
  )
  
}

export default App