const request=require("request")

const forcast=(latitude,longtitude,callback)=>{
const url="https://api.weatherapi.com/v1/current.json?key=ce4e28b88da14f08b3b75206262711&q="+ latitude +"," + longtitude 
request({url ,json:true},(error,response)=>{
    if (error) {
    callback("error low-level",undefined)
    }
    else if(response.body.error){
    callback(response.body.error.message,undefined)
    }
    else{
    callback(undefined, response.body.current.temp_c)
}}
)}

 module.exports=forcast