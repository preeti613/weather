const apiKey="6ae869f9314e81d66069b6aa3467e9d7";

const form=document.getElementById("weatherForm");

form.addEventListener("submit",async(e)=>{

e.preventDefault();

const city=document.getElementById("city").value;

const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

const res=await fetch(url);

const data=await res.json();

if(data.cod!="200"){

alert("City Not Found");

return;

}

document.getElementById("weatherCard").style.display="block";

document.getElementById("cityName").innerHTML=`${data.name}, ${data.sys.country}`;

document.getElementById("temp").innerHTML=`${Math.round(data.main.temp)}°C`;

document.getElementById("description").innerHTML=data.weather[0].description;

document.getElementById("icon").src=`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

document.getElementById("feels").innerHTML=`Feels Like : ${data.main.feels_like}°C`;

document.getElementById("humidity").innerHTML=`Humidity : ${data.main.humidity}%`;

document.getElementById("wind").innerHTML=`Wind : ${data.wind.speed} m/s`;

document.getElementById("direction").innerHTML=`Direction : ${data.wind.deg}°`;

document.getElementById("pressure").innerHTML=`Pressure : ${data.main.pressure} hPa`;

document.getElementById("visibility").innerHTML=`Visibility : ${data.visibility/1000} km`;

const sunrise=new Date(data.sys.sunrise*1000).toLocaleTimeString();

const sunset=new Date(data.sys.sunset*1000).toLocaleTimeString();

document.getElementById("sunrise").innerHTML=`Sunrise : ${sunrise}`;

document.getElementById("sunset").innerHTML=`Sunset : ${sunset}`;

}catch(err){

alert("Something Went Wrong");

}

});