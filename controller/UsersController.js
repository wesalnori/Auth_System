UserModel = require('../model/UserModel');

exports.login = async(req , res) => {

    const username = req.body.username;
    const password = req.body.password;

if(!username || !password ){
      return res.json({
        msg: "username or password incorrect",
        state : 0 ,
        Data: []
      })

    }   
const user = await UserModel.findOne({
  username: username,
});
    if(!user){
      return res.json({
        msg: "user not found",
        state : 0 ,
        Data: [],
      })
    } 
    if(password === user.password){
       return res.json({
        msg: "  Authenticated successfully",
        state : 1 ,
        Data: user
      })

    } else {
      return res.json({
        msg: " password incorrect",
        state : 0 ,
        Data: []        
      })
    }
};

exports.signup = async(req , res) => {

 const username = req.body.username;
 const password = req.body.password;
 const email = req.body.email;
 const phone = req.body.phone;

 if(!username || !password  || !email || !phone ){
      return res.json({
        msg: " username or password incorrect",
        state : 0 ,
        Data: []
      })

    }  
    const user = await UserModel.findOne({
      $or: [
        { username: username },
        { email: email },
      ]
    }); 
    if(user){
      return res.json({
        msg: "  is username or email already taken",
        state : 0 ,
        Data: []
      })
    } 

   await UserModel.create({
        username : username,
        email : email,
        password : password,
        phone : phone
      }).then((data) => {
        res.json({
          msg: "Account created successfully",
          state : 1 ,
          Data: data
        })
      }).catch((err) => {
        console.log(err);
        res.json({
          msg: "internal server error contact support",
          state : 0 ,
          Data: []
        })
      })

   }


