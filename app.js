require("dotenv").config()

const express = require ('express');
const app = express();
app.use(express.json()); // Parse JSON bodies

let todos = [ 
    { id: 1, task: 'Learn Node.js', completed: false },
    { id: 2, task: 'Build CRUD API', completed: false },
    { id: 3, task: 'Understand all about NPM', completed: true},
    { id: 4, task: 'Submit assignment before deadline', completed: false},
    { id: 5, task: 'Understand POST,GET,UPDATE,&DELETE Methods', completed: true},
];
// GET ALL __ READ
app.get('/todos', (req, res) => {
res.status(200).json(todos); // Send array as Json
}); 

// ACTIVE ONLY Must be before todos/:id; so it is not treated as an id params
app.get('/todos/active', (req, res) => {
  const active = todos.filter((t) => !t.completed);
  res.json(active);
})

// GET SINGLE __ READ
app.get('/todos/:id', (req, res) => {
  const todo = todos.find (t => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ message:'todo not found'})
res.status(200).json(todo); // Send single todo as Json
}); 

// POST New - Create
app.post('/todos', (req, res) => {
  const { task, completed } = req.body;
  if(!task) return res.status(404).json({ message:'task field required'})
  if(!completed) return res.status(404).json({ message:'completed field required'})  
  const newtodo = { id: todos.length + 1, ...req.body }; //AUTO ID
  todos.push(newtodo);
  res.status(201).json(newtodo); //ECHO BACK
});

// PATCH Update
app.patch('/todos/:id', (req, res) => {
    const todo = todos.find((t) => t.id === parseInt(req.params.id)); //Array.find()
    if(!todo) return res.status(404).json({ message: 'Todo not found'});
    Object.assign(todo, req.body); // Merge: e.g., {completed: true}
    res.status(200).json(todo);
});

// DELETE Remove
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = todos.length;
  todos = todos.filter((t) => t.id !== id); // Array.filter() -- non-destructive   
  if (todos.length === initialLength)
    return res.status(404).json({error: 'Not Found'});
res.status(204).send(); // Silent Succes  
});

app.use((err, req, res, next) =>  {
  res.status(500).json({error: "Server Error" })
})

const PORT = process.env.PORT
app.listen(PORT, () => console.log("Example app listening on port"))