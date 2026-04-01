import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import "./Info.css";

export default function Info({info}){
  const  Init_URL ="https://images.unsplash.com/photo-1501973801540-537f08ccae7b"
  
  
    return(
        <div className="Info">
            <h2>WeatherInfo</h2>
           <div className="card"> 
             <Card sx={{ maxWidth: 345 }}>
              <CardActionArea>
              <CardMedia
                component="img"
                height="140"
                 image={Init_URL}
                 alt="green iguana"
                />
                 <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {info.city}
                   </Typography>
                   <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                   Temperature={info.temp}
                   <br></br>
                 Humidity={info.humidity}
                 <br></br>
                  TempMax={info.temp_max}
                  <br></br>
                   TempMin={info.temp_min}
                   <br></br>
                   Pressure+{info.pressure}
                   <br></br>
                  Feel-Like={info.feels_like}
                 </Typography>
                  </CardContent>
                 </CardActionArea>
                 </Card>
            </div>
       </div>


    );
}