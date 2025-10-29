import mongoose from "mongoose";
import bcrypt from "bcryptjs";


const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"]
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:[true,"password is required"],
        minlength:[6,"password msut be in length of six"],

    },
    cartitems:[
        {
            quantity:{
                type:Number,
                default:1,
            },
            product:{
              type:mongoose.Schema.Types.ObjectId,
              ref:"product",

            }
        }
    ],
    role:{
        type:String,
        enum:["customer","admin"],
        default:"customer",
    },
},{
    timestamps:true
})

//pre save hook we use to hash before storing into the database
userSchema.pre("save",async function(next){
    if(!this.isModified("password")) return next();
    try{
        const salt=await bcrypt.genSalt(10);
        this.password=await bcrypt.hash(this.password,salt); 
        next()


    }catch(err){
        next(err);

    }

})
userSchema.methods.comparepassword=async function(password){
    return bcrypt.compare(password,this.password);
}

const User=mongoose.model("User",userSchema);
export default User;