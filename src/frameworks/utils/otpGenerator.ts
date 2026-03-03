class OtpGenerator{
    generateOTP(): string {
       const otp: number = Math.floor(10000 + Math.random() * 90000);
       console.log(otp);
       return otp.toString();
   }
}

export default OtpGenerator

