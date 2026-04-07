import express from 'express';
import cors from 'cors';

// Create an instance of the Express application
const app = express();
// Define the port number for the server to listen on
const PORT = 3000;


app.use(cors());// Middleware to enable CORS
app.use(express.json());// Middleware to parse JSON bodies


app.get('/hello', (req, res) => {
    res.json({ message: 'Hello from server 🚀!',
        success: true 
    });
 });


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});