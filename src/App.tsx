import { Suspense, useState } from "react"
import Benner from "./component/usSection/Benner"
import Navber from "./component/usSection/Navber"
import Players from "./component/players/Players"
import type { PlayerType } from "./component/playertyps/players"
import "react-toastify/dist/ReactToastify.css"
import { ToastContainer } from "react-toastify"

function App() {

  const [coin, setCoin] = useState(5000)

  const  playersPromise = async () : Promise<PlayerType[]> => {
    const res = await fetch("/public/data.json")
    const data = await res.json();
    return data
  }

  return (
    <>
      <Navber coin={coin} setCoin={setCoin}/>
      <Benner/>
      <ToastContainer />
      <Suspense fallback={<h3>Looding....</h3>}>
        <Players playersPromise={playersPromise()} coin={coin} setCoin={setCoin}/>
      </Suspense>
    </>
  )
}

export default App
