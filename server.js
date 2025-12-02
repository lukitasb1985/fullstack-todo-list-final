
const express = require('express');
const mysql = require('mysql2'); 
const cors = require('cors'); 

const app = express();
const PORT = 3000;


app.use(cors()); 
app.use(express.json()); 


const db = mysql.createConnection({
    host: 'localhost', 
    user: 'root',      
    password: 'uruguay1930', 
    database: 'todolist_db'
});


db.connect(err => {
    if (err) {
        console.error('Error conectando a la base de datos:', err.stack);
        return;
    }
    console.log('✅ Conexión exitosa a MySQL (ID: ' + db.threadId + ')');
});



app.get('/api/tareas', (req, res) => {
    
    const SQL = 'SELECT * FROM tareas ORDER BY estado ASC, id DESC'; 
    db.query(SQL, (err, results) => {
        if (err) {
            console.error('Error al obtener tareas:', err);
            return res.status(500).send('Error del servidor al obtener tareas');
        }
        res.json(results); 
    });
});



app.post('/api/tareas', (req, res) => {
    const { nombre, descripcion } = req.body;
    
    
    if (!nombre) {
        return res.status(400).send('El nombre de la tarea es obligatorio.');
    }

    
    const SQL = 'INSERT INTO tareas (nombre, descripcion) VALUES (?, ?)';
    db.query(SQL, [nombre, descripcion], (err, result) => {
        if (err) {
            console.error('Error al crear tarea:', err);
            return res.status(500).send('Error del servidor al crear tarea');
        }
        
        res.status(201).json({ 
            id: result.insertId, 
            nombre: nombre, 
            descripcion: descripcion, 
            estado: 0 
        }); 
    });
});



app.put('/api/tareas/:id', (req, res) => {
    const taskId = req.params.id;
    const { estado } = req.body; 

    
    if (estado === undefined || (estado !== 0 && estado !== 1)) {
        return res.status(400).send('El estado (0 o 1) es obligatorio para actualizar.');
    }

    const SQL = 'UPDATE tareas SET estado = ? WHERE id = ?';
    db.query(SQL, [estado, taskId], (err, result) => {
        if (err) {
            console.error('Error al actualizar tarea:', err);
            return res.status(500).send('Error del servidor al actualizar tarea');
        }
        if (result.affectedRows === 0) {
            return res.status(404).send('Tarea no encontrada.');
        }
        res.json({ message: 'Tarea actualizada correctamente.' });
    });
});



app.delete('/api/tareas/:id', (req, res) => {
    const taskId = req.params.id;

    const SQL = 'DELETE FROM tareas WHERE id = ?';
    db.query(SQL, [taskId], (err, result) => {
        if (err) {
            console.error('Error al eliminar tarea:', err);
            return res.status(500).send('Error del servidor al eliminar tarea');
        }
        if (result.affectedRows === 0) {
            return res.status(404).send('Tarea no encontrada.');
        }
        res.json({ message: 'Tarea eliminada correctamente.' });
    });
});



app.listen(PORT, () => {
    console.log(`🚀 Servidor Express escuchando en http://localhost:${PORT}`);
});