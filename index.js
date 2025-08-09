const express = require('express')
const mongoose = require('mongoose');
const app = express()

const port =process.env.PORT || 5000;
//abdulaziz758015
//VpPphWLnxFcod5Ww



async function main() {
  await mongoose.connect('mongodb+srv://abdulaziz758015:VpPphWLnxFcod5Ww@food-blog-app.eqhdr0d.mongodb.net/?retryWrites=true&w=majority&appName=Food-blog-app');

  app.get('/', (req, res) => {
  res.send('Food blog site server')
})


}
main().then(()=>console.log('mongodb connected successfully')).catch(err => console.log(err));



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
