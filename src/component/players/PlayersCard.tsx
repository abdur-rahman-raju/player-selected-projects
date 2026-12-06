
import { FaUser } from "react-icons/fa"
import { IoIosFlag } from "react-icons/io"

import type { PlayerType } from "../playertyps/players"
import { useState } from "react"
import { toast } from "react-toastify"

export interface PlayersCardProps {
    item: PlayerType
    coin: number
    setCoin:React.Dispatch<React.SetStateAction<number>>
    selectedPlayers: PlayerType[]
    setSelectedPlayers: React.Dispatch<React.SetStateAction<PlayerType[]>>
}

export default function PlayersCard({ item , coin, setCoin, selectedPlayers, setSelectedPlayers}: PlayersCardProps) {

    const [clickBtn, setClickBtn] = useState(false)

    const handaleChoosePlayer = () => {

    const newCoinPrice = coin - item.price

    if (newCoinPrice < 0) {
        toast.error("Money is not enough!")
    } else {
        setCoin(newCoinPrice)
        setClickBtn(true)
        toast.success("Player selected successfully!")
    }

    setSelectedPlayers([...selectedPlayers, item])

}

    return (
        <div className="container mx-auto">

            {/* CHANGE 2: Hover animation, rounded corner এবং shadow */}
            <div className="card bg-base-100 shadow-md my-4
                overflow-hidden rounded-2xl
                transition-all duration-300
                hover:shadow-2xl hover:-translate-y-2">

                {/* CHANGE 3: Player Image */}
                <figure className="h-64 bg-base-200 overflow-hidden">
                    <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover
                        transition-transform duration-500
                        hover:scale-105"
                    />
                </figure>

                <div className="card-body p-5">

                    {/* CHANGE 4: Player Name */}
                    <h2 className="card-title text-xl font-bold">
                        <FaUser className="text-primary" />
                        {item.name}
                    </h2>

                    {/* CHANGE 5: Country এবং Role */}
                    <div className="flex justify-between items-center mt-2">

                        <p className="flex items-center gap-2 text-base-content/70">
                            <IoIosFlag className="text-primary text-xl" />
                            {item.country}
                        </p>

                        <span className="badge badge-primary badge-outline p-3">
                            {item.role}
                        </span>

                    </div>

                    <div className="divider my-1"></div>

                    {/* CHANGE 6: Rating Section */}
                    <div>
                        <h3 className="font-bold text-lg mb-3">
                            Player Information
                        </h3>

                        <div className="flex justify-between items-center mb-3">
                            <span className="text-base-content/60">
                                Batting Style
                            </span>

                            <span className="font-semibold">
                                {item.battingStyle}
                            </span>
                        </div>

                
                    </div>

                    {/* CHANGE 7: Price এবং Choose Player Button */}
                    <div className="flex justify-between items-center gap-2">

                        <div>
                            <p className="text-sm text-base-content/60">
                                Player Price
                            </p>

                            <h3 className="text-xl font-bold text-primary">
                                ${item.price}
                            </h3>
                        </div>

                        <button disabled={clickBtn} onClick={() => handaleChoosePlayer()} className="btn btn-primary rounded-lg">
                            
                            {
                                clickBtn ? "Selected Players" : "Choose Players"
                            }
                            
                        </button>

                    </div>

                </div>
            </div>
        </div>
    )
}
