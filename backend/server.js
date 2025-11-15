const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); // Import Mongoose

const app = express();
const port = 3001; // This is the port *inside* the container

// === Middleware ===
// Enable CORS
app.use(cors());
// Increase payload size limit to accept Base64 image strings (e.g., 10mb)
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));


// === Database Connection ===
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/todoapp';

mongoose.connect(mongoUri)
  .then(() => console.log('Successfully connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// === Database Schema & Model ===
const TaskSchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: true,
  },
  completionStatus: {
    type: Boolean,
    default: false,
  },
  image: {
    type: String, // Will store the Base64 Data URL
    required: true,
  },
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps
});

const Task = mongoose.model('Task', TaskSchema);


// === API Routes (CRUD) ===

// A "health check" route
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// --- C: Create a new task ---
app.post('/api/tasks', async (req, res) => {
  try {
    const { itemName, image } = req.body;
    if (!itemName || !image) {
      return res.status(400).json({ message: 'Missing itemName or image' });
    }
    
    const newTask = new Task({
      itemName,
      image,
      completionStatus: false,
    });
    
    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ message: 'Server error creating task' });
  }
});

// --- R: Read all tasks ---
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 }); // Get newest first
    res.status(200).json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ message: 'Server error fetching tasks' });
  }
});

// --- U: Update a task (for completion status) ---
app.put('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { completionStatus } = req.body;
    
    if (typeof completionStatus !== 'boolean') {
        return res.status(400).json({ message: 'Invalid completionStatus' });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { completionStatus },
      { new: true } // Return the updated document
    );
    
    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }
    
    res.status(200).json(updatedTask);
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ message: 'Server error updating task' });
  }
});

// --- D: Delete a task ---
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTask = await Task.findByIdAndDelete(id);
    
    if (!deletedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }
    
    res.status(204).send(); // No content
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ message: 'Server error deleting task' });
  }
});


// === Start Server ===
app.listen(port, () => {
  console.log(`Backend server listening on port ${port}`);
});