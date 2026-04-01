import React, { useState } from "react";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./index.css";

export default function Searchbox({updateInfo}){
     let [city,setCity] = useState("");
    const App_Url =  "https://api.openweathermap.org/data/2.5/weather?";
    const Api_key = "11193d76782ebb25ee8f05045779777f";
    let getWeatheInfo = async()=>{
       let response=  await fetch(`${App_Url}q=${city}&appid=${Api_key}`);
       let jsonresponse = await response.json();
       console.log(jsonresponse);
       let result ={
        city:city,
        feels_like:jsonresponse.main.feels_like,
        grnd_level:jsonresponse.main.grnd_level,
        humidity:jsonresponse.main.humidity,
        pressure: jsonresponse.main.pressure,
        sea_level:jsonresponse.main.sea_level,
        temp:jsonresponse.main.temp,
        temp_max:jsonresponse.main.temp_max,
        temp_min:jsonresponse.main.temp_min,
        weather:jsonresponse.weather[0].description,

       };
       console.log(result);
       return result;
    }
    let handlechange=(evt)=>{setCity(evt.target.value)};
    let handlesubmit=async(evt)=>{evt.preventDefault(); console.log(city);setCity("");let info=await getWeatheInfo();updateInfo(info)}
    return(
    <div className="Searchbox">
        <h2>Serach for the weather</h2>
        <form onSubmit={handlesubmit}>
             <TextField id="city" label="City name" variant="outlined" required value={city} onChange={handlechange}/>
             <br></br>
               <Button variant="contained"  type="submit">Click me</Button>
             
        </form>
        </div>
    );
}