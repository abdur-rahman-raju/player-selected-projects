import { use, useState } from "react"
import type { PlayerType } from "../playertyps/players"
import AvailablePlayers from "./AvailablePlayers"
import SelectedPlayers from "./SelectedPlayers"

export interface PlayersProps {
    playersPromise: Promise<PlayerType[]>
    coin: number
    setCoin:React.Dispatch<React.SetStateAction<number>>
}

export default function Players({ playersPromise , coin, setCoin}: PlayersProps) {

    const players = use(playersPromise)

    const [btnType, setBtnType] = useState("available")
    const [selectedPlayers, setSelectedPlayers] = useState<PlayerType[]>([]);


    const handaleBtn = (type : string) => {
        setBtnType(type)
    }
    
    return (
        <div className="container mx-auto">

            <div className="flex justify-between mt-5 mb-3">
                <h1 className="font-bold text-3xl">{btnType === "available" ? "Available Players" : "Slected Players"}</h1>

                <div>
                    <button onClick={() => handaleBtn("available")} 
                    className={`btn ${btnType === "available" ? "btn-success" : ""} rounded-r-none`}
                    >Available</button>

                    <button onClick={() => handaleBtn("selected")} 
                    className={`btn ${btnType === "selected" ? "btn-success" : ""} rounded-l-none`}
                    >Selected</button>
                </div>
            </div>

           {btnType === "available"
    ? <AvailablePlayers
        players={players}
        coin={coin}
        setCoin={setCoin}
        selectedPlayers={selectedPlayers}  setSelectedPlayers={setSelectedPlayers}
      />
    : <SelectedPlayers selectedPlayers={selectedPlayers}  setSelectedPlayers={setSelectedPlayers} coin={coin} setCoin={setCoin} />
}

        </div>
    )
}