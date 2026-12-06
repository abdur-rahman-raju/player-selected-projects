import { TbTrash } from "react-icons/tb"
import type { PlayerType } from "../playertyps/players"

export interface SelectedPlayersProps {
    selectedPlayers: PlayerType[]
    setSelectedPlayers: React.Dispatch<React.SetStateAction<PlayerType[]>>
    coin: number
    setCoin:React.Dispatch<React.SetStateAction<number>>
}

export default function SelectedPlayers({selectedPlayers, setSelectedPlayers , coin, setCoin}: SelectedPlayersProps) {
    console.log(selectedPlayers, setSelectedPlayers)

    const handleRemove = (item2: PlayerType) => {
        const removiePlayer = selectedPlayers.filter((selectedPlayers) =>
            selectedPlayers.name != item2.name
        )
        setSelectedPlayers(removiePlayer)

        const newCoinPrice = coin + item2.price
        setCoin(newCoinPrice)
    }

    if(selectedPlayers.length === 0){
        return <div>
            <h1 className="font-bold text-3xl p-20 border text-red-900 border-amber-800 m-5 text-center">No Selected Players</h1>
        </div>
    }

    return (
        <div>
            {
                selectedPlayers.map((item2, index) => (
                    <div key={index} className="flex gap-3 border rounded-2xl items-center border-red-900 py-3 px-5 justify-between">
                        <div className="flex justify-between gap-2.5">
                             <img src={item2.image} alt="" width={50} height={50}/>
                             <div>
                               <h2 className="font-bold text-2xl"> {item2.name}</h2>
                               <h2 className="font-semibold text-xl"> {item2.role}</h2>
                             </div>
                        </div>
                        <TbTrash onClick={() => handleRemove(item2)} className="text-red-700 text-3xl cursor-pointer"/>
                    </div>
                ))
            }
        </div>
    )
}