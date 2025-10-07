const express = require("express");
const app = express();
const cors = require("cors");
const pool = require("./db");
const morgan = require("morgan");

//middleware
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

//ROUTES//

// 1. Create a todo
app.post("/todos", async (req, res) => {
    try {
        const { description } = req.body;
        const newTodo = await pool.query(
            "INSERT INTO todo (description) VALUES($1) RETURNING *",
            [description]
        );
        res.json(newTodo.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "An error occurred while creating the todo." });
    }
});

// 2. Get all todos
app.get("/todos", async (req, res) => {
    try {
        const allTodos = await pool.query("SELECT * FROM todo");
        res.json(allTodos.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "An error occurred while fetching todos." });
    }
});

// 3. Get a specific todo
app.get("/todos/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const todo = await pool.query("SELECT * FROM todo WHERE todo_id = $1", [id]);
        
        if (todo.rows.length === 0) {
            return res.status(404).json({ error: "Todo not found." });
        }
        res.json(todo.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "An error occurred while fetching the todo." });
    }
});

// 4. Update a todo
app.put("/todos/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { description } = req.body;
        const updateTodo = await pool.query(
            "UPDATE todo SET description = $1 WHERE todo_id = $2 RETURNING *",
            [description, id]
        );
        
        if (updateTodo.rows.length === 0) {
            return res.status(404).json({ error: "Todo not found." });
        }
        res.json(updateTodo.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "An error occurred while updating the todo." });
    }
});

// 5. Delete a todo
app.delete("/todos/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deleteTodo = await pool.query("DELETE FROM todo WHERE todo_id = $1 RETURNING *", [id]);
        
        if (deleteTodo.rows.length === 0) {
            return res.status(404).json({ error: "Todo not found." });
        }
        res.json({ message: "Todo was deleted successfully." });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "An error occurred while deleting the todo." });
    }
});


// Function to start the server
const startServer = async () => {
    try {
        // Test the database connection
        await pool.query("SELECT NOW()");
        console.log("✅ Database connection successful.");

        // Start listening for requests only after the DB is connected
        app.listen(5001, () => {
            console.log("🚀 Server has started on port 5001");
        });
    } catch (err) {
        console.error("❌ Failed to connect to the database:", err.message);
        process.exit(1);
    }
};

// Call the function to start the server
startServer();