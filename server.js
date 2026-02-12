
const express =require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const path =require('path');
app.listen(PORT, () => {
  console.log('Server running on port', PORT);
}); 
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});


app.post('/login', (req, res) => {
	console.log(req.body);  

  res.send('login success!');
});

app.use(express.urlencoded({ extended: true }));