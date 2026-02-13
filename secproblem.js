function validOtp(otp){
   if(typeof otp!="string"){
    return "invalid";
    

   }
    if (otp[0] === "p" && otp[1] === "h") 
    {
        if(otp.length==8){
            return true;
        }
        else{
            return false;

        }
    }
    else{
        return false;
    }

   
}
