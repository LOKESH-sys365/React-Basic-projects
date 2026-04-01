import { useState } from "react";
import Searchbox from "./Searchbox"
import Info from "./info";
export default function Weather(){
    const [weatherinfo,setweatherinfo] = useState("");
     let info ={
    city:"delhi",
    weather:"haze",
    feels_like:300.43,
        grnd_level:984,
        humidity:47,
        pressure:1009, 
        sea_level:1009,
        temp:300.2,
        temp_max:300.2,
        temp_min:300.2,
   };
   let updateInfo =(info)=>{
    setweatherinfo(info);
   }
    return(
        <div style={{textAlign:"center"}}>
            <h2>Weather app by Sidh</h2>
            <Searchbox updateInfo={updateInfo}/>
            <Info info={weatherinfo}/>
        </div>
    )
}