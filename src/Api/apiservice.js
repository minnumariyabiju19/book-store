
import axiosInstance from "./axiosinstance";

//api call should be call by component axioService
const apiService=async(httpMethod,url,reqBody)=>{
  const reqConfig={
    method:httpMethod,
    url,
    data:reqBody
  }
    try{
      const response=await axiosInstance(reqConfig)
       return response
      
    }catch(err){
       
    console.log(err);
    return err.response;
  
    }
}

export default apiService
