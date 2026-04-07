import express from 'express';
import fs from 'fs';
import path from 'path';
import cors from 'cors';

const app = express();
const PORT = 3001;
const DB_PATH = path.join(process.cwd(), 'products.json');

app.use(cors());
app.use(express.json());

// Load initial products if file doesn't exist
const INITIAL_PRODUCTS = [
  {
    id: '1',
    name: "Oud Royal",
    price: "$285",
    type: "Oriental • Woody",
    description: "Una danza profunda de madera de oud centenaria y resinas sagradas que evocan la mística del desierto.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuALbBA7VTB7eUsiNQLjTtK9JRI9VmvQm7Uz8nrJnnanu4SkzYtQ5VVFn43N7LjqnwNfepLY4o2Q28bNAkwNE7PJcuR2aTD60CgAXQjpLRFz4M2HX18GqslDi5CLSZ9xisRQfPJ70JQyIEKQvTAKIcpTlEOtn0NSmgf4BRy-023uV_FrE5i-5YLiBY63e50bcngpXhwdtceirXLTj7EQCq8MFUxPrCpFn1IyR6THU47U0w9tDXlpgoKCsZvSyf1Ion1lX1scAyRIsZM"
  },
  {
    id: '2',
    name: "Floral Nectar",
    price: "$210",
    type: "Floral • Sweet",
    description: "Un ramo etéreo de jazmín nocturno y miel silvestre, capturando la esencia de un jardín al amanecer.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAT82RIJ583LpS-B5ORqBuNSlsjc4F-LEkagigEB1vKRzUCw5pt1WJ5Zfg0VV-MgZVNPvSmkcKEkpnGLsPfFfKLj5UVbQJL56qpajYQHJ5ZmaCqbnfe439RG7staVqHBQZvUQZnFDlMr3voofXIDF7OfDj4qGeMyeYw-s9IQfYOnhK56NW9ChX0hsfo2qpmLYLb_-ca8NthfMkw1pkSCojpqI36s0y6gVYj6Z93S3T2VcEW4le_6q_VpUvQoXV3Ot_r8p9v-JxXAPQ"
  },
  {
    id: '3',
    name: "Ambre Noir",
    price: "$245",
    type: "Amber • Spicy",
    description: "Poderoso y envolvente. Una mezcla audaz de ámbar gris y especias exóticas para el alma nocturna.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNN81lHiMf2Jo2mw7GkjQqz35v95L3xsCLmL9Y21HBMHfY_gIYmE9yqMOsOgxaSbqI1DkFe0XEeza2Ai8SoBMH8sKbuLEX3qlYMtVlmSFh9ArQUHIJZoDlwlyPHaQhVE-zOutihss8TIctZDb7C690gexxfIiCBkZoaFQsfJdb5KytjRJcp2vEqm40plutBy6jJF1tQscahjaN3Xy-fTnyz-uXe1mXO6wgAqK8aq9LtkS_aqkpEEW0JzIQw9a16HXQsLGPJU5Dp_k"
  }
];

const getProducts = () => {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_PRODUCTS, null, 2));
    return INITIAL_PRODUCTS;
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
};

const saveProducts = (products) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(products, null, 2));
};

app.get('/', (req, res) => {
  res.send('<h1>API Activa: L\'ESSENCE</h1><p>El catlogo est en <a href="http://localhost:3000">http://localhost:3000</a></p>');
});

app.get('/api/products', (req, res) => {
  res.json(getProducts());
});

app.post('/api/products', (req, res) => {
  const products = req.body;
  saveProducts(products);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
