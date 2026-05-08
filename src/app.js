const express = require('express')
const userModel = require('./models/user.model')

const app = express()

app.use(express.json())

//creation in db

app.post('/create-user', async (req, res) => {

    try {

        let { name, email, mobile, password } = req.body
        
         if(!name ||!email||!mobile||!password )
         {
          return res.status(400)({
            messsage:"All fields are required"
          })
         }

        let newUser = await userModel.create({
            name,
            email,
            mobile,
            password
        })

        return res.status(201).json({
            message: 'User created successfully',
            user: newUser
        },
      )

    } catch (error) {

        return res.status(500).json({
            message: 'Internal server error',
            error: error.message
        })

    }

})

//finding in db

app.get('/find-user',async(req,res)=>{
  let users= await userModel.find();

  return res.status(200).json({
    message:'user fetched successfully',
    users
  })
})

//update in db

app.put('/users/update/:id',async(req,res)=>{
  try {
    let { name, email, mobile, password } = req.body
        
         if(!name ||!email||!mobile||!password )
         {
          return res.status(400)({
            messsage:"All fields are required"
          })
         }

        let {id}=req.params
  
       let updateuser=await userModel.findByIdAndUpdate(id,{
           name,
            email,
            mobile,
            password
       },{
        new:true
       })

       return res.status(200).json({
        message:"data updated successfully",
        updateuser
       })



  } catch (error) {
    console.log(error);
    
    return res.status(500).json({
      message:'Internal server error'
    })
  }
})

//delete in db

app.delete('/users/delete/:id',async(req,res)=>{
  try {
   let {id}=req.params;

   await userModel.findByIdAndDelete(id)

   return res.status(200).json({
    message:"user deleted"
   })

    
  } catch (error) {
    return res.status(500).json({
      message:"Internal server error"
    })
  }
})

module.exports = app