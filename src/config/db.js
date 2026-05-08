const {default:mongoose}=require('mongoose')

let connectDB=async()=>{
    try{
    await mongoose.connect('mongodb://Pratice:11223344@ac-r7oxays-shard-00-00.enqs9oq.mongodb.net:27017,ac-r7oxays-shard-00-01.enqs9oq.mongodb.net:27017,ac-r7oxays-shard-00-02.enqs9oq.mongodb.net:27017/?ssl=true&replicaSet=atlas-rbm2qq-shard-0&authSource=admin&appName=Cluster0/king')
   console.log('Mongodb connected');
      
}
    catch(error){
      console.log('Error in connecting',error);
      
    }
}

module.exports=connectDB