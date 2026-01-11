// weather api call with then catch
function getWeather(city){
    let apikey = `b92e57938eaebc6ded1fcf3a2f5b4bc3`;
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`)
    .then((raw)=>raw.json())
    .then((data)=>{
        console.log(data.main.temp);
    })
}

getWeather("Moscow");


// weather api call with async await

async function getWeatherAsync(city){
    try{
        let apikey = `b92e57938eaebc6ded1fcf3a2f5b4bc3`;
        let raw = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`);
        let data = await raw.json();
        if(data.main.temp < 0){
            console.warn("It's freezing in " + city);
        }
        else if (data.main.temp >= 0 && data.main.temp <= 20){
            console.info("It's cool in " + city);
        }
        else if(data.main.temp > 20 && data.main.temp <= 35){
            console.log("It's warm in " + city);
        }
        else{
            console.error("It's hot in " + city);
        }
    }
    catch(err){
        console.error("Error fetching weather data: ", err);
    }
}

getWeatherAsync("Moscow");



const users = [
    "yuvraj#gmail.com",
    "john#doe.com", 
    "alice#yahoo.com"
]

function sendEmail(email){
    return new Promise((resolve,reject)=>{
        let Time = Math.floor(Math.random()*5);
        setTimeout(()=>{
            if(Time <=5) resolve(`Email sent to ${email} in ${Time} seconds`);
            else reject(`Failed to send email to ${email}`);
        })
    })
}

sendEmail("tuvra@gmail.com")
.then((msg)=>console.log(msg))
.catch((err)=>console.error(err));



async function sendBulkEmails(userList){
    for(const user of userList){
        try{
            let msg = await sendEmail(user.replace("#","@"));
            console.log(msg);
        }
        catch(err){
            console.error(err);
        }
    }

}

sendBulkEmails(users);