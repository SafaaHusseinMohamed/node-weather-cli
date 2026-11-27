
const request=require("request")

const forc=require("./forcast")
const geo=require("./geo")

const country=process.argv[2]

geo(country,(error,data)=>{
    if(error){
      console.log("error",error)
    }
    forc(data.latitude,data.longtitude,(forcasterror,temp)=>{
        if(forcasterror){
    console.log("erroe",error)
        }
        else
    console.log("temprature: ",temp)
    console.log("Longitude:", data.longtitude)
    console.log("Latitude:", data.latitude)
})
})


