
import type React from "react";
import Logo from "../../assets/logo.png"

export interface NavberProps {
    coin: number
    setCoin:React.Dispatch<React.SetStateAction<number>>
}

const Navber = ({ coin , setCoin}: NavberProps) => {
    
    console.log(coin, setCoin)
    
     return (
        <div className=" bg-pink-300">
            <div className="container mx-auto flex justify-between items-center" >
                <img src={Logo} alt="" />

                <ul className="flex justify-between gap-4">
                    <li>Home</li>
                    <li>Fixture</li>
                    <li>Teams</li>
                    <li>Schedules</li>
                </ul>

                <h2 className="font-bold text-2xl">{coin}</h2>
            </div>
        </div>
    );
}

export default Navber;