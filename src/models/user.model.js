const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const userSchema = new mongoose.Schema({
    name :{
        type:String,
        required:[true, "Name is required to make an account"],
        trim : true
    },
    email :{
        type : String,
        required : [true, "Email is required to make an account"],
        trim : true,
        match : [/.+\@.+\..+/, "Please fill a valid email address"],
        lowercase : true,
        unique : [true,"Email already exists"]
    },
    password :{
        type : String,
        required : [true, "Password is required to make an account"],
        minlength : [8, "Password must be at least 8 characters long"],
        select : false
    },
    systemUser:{
        type:Boolean,
        default : false,
        immutable: true,
        select:false
    }
},{
    timestamps : true
})
userSchema.pre("save", async function(){
    if(!this.isModified("password")){
        return 
    }
    const hash = await bcrypt.hash(this.password, 10)
    this.password = hash
    return 
})
userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password, this.password)
}
const userModel = mongoose.model("user", userSchema)
module.exports = userModel