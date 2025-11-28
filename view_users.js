const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./users.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
        return;
    }
});

db.all(`SELECT id, username, password_hash, created_at FROM users`, [], (err, rows) => {
    if (err) {
        throw err;
    }
    console.log("--- Registered Users ---");
    if (rows.length === 0) {
        console.log("No users found in the database.");
    } else {
        rows.forEach((row) => {
            console.log(`ID: ${row.id}`);
            console.log(`Username: ${row.username}`);
            console.log(`Created At: ${row.created_at}`);
            console.log(`Password Hash: ${row.password_hash.substring(0, 20)}...`); // Truncate hash for readability
            console.log("------------------------");
        });
    }
    db.close();
});
