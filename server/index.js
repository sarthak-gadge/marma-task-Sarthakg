const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

// Requirement 4: Dummy API with specific images
const products = [
  { 
    id: 1, 
    name: "PPW BLACK BACKPACK", 
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg", 
    alt: "Professional black waterproof backpack for urban travel" // SEO Alt Text
  },
  { 
    id: 2, 
    name: "DINO YELLOW PLUSH", 
    image: "https://images.pexels.com/photos/1630344/pexels-photo-1630344.jpeg", 
    alt: "Soft yellow dinosaur plush toy for kids" 
  },
  { 
    id: 3, 
    name: "LEATHER TOTE BAG", 
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg", 
    alt: "Tan leather luxury tote bag with handles" 
  },
  { 
    id: 4, 
    name: "GREY URBAN BAG", 
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg", 
    alt: "Modern grey commuter shoulder bag" 
  }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.listen(5000, () => console.log('Server running on 5000'));