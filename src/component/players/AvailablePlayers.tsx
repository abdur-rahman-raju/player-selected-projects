import type { PlayerType } from "../playertyps/players";
import PlayersCard from "./PlayersCard";

export interface AvailablePlayersProps {
    players: PlayerType[]
    coin: number
    setCoin:React.Dispatch<React.SetStateAction<number>>
    selectedPlayers: PlayerType[]
    setSelectedPlayers: React.Dispatch<React.SetStateAction<PlayerType[]>>
}

const AvailablePlayers = ({ players , coin, setCoin, selectedPlayers, setSelectedPlayers}: AvailablePlayersProps) => {
    
    return (
        <div className="container mx-auto">
            <div className="container mx-auto grid grid-cols-3 gap-4">
            {
                players.map((item, index) => (
                    <div key={index} className="">
                        <PlayersCard item={item} coin={coin}
                            setCoin={setCoin}
                            selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}
                
                            />
                    </div>
                ))
            }
        </div>
        </div>
    )
}

export default AvailablePlayers;