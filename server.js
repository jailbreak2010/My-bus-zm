const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());



let buses = [

  {
    company: "My Bus Express",
    from: "Lusaka",
    to: "Ndola",
    duration: "4 Hours",
    departure: "10:00 AM",
    price: 250,
    seats: 3,
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop"
  },

  {
    company: "Royal Line",
    from: "Lusaka",
    to: "Livingstone",
    duration: "7 Hours",
    departure: "08:30 AM",
    price: 420,
    seats: 0,
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=1200&auto=format&fit=crop"
  }

];



app.get('/buses', (req, res) => {

  res.json(buses);

});



app.post('/add-bus', (req, res) => {

  buses.push(req.body);

  res.json({
    message: 'Bus Added Successfully'
  });

});



app.listen(3000, () => {

  console.log('Server running on port 3000');

});