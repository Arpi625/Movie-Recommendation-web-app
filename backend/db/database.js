import sqlite3 from "sqlite3";

// create / connect SQLite database
const db = new sqlite3.Database("./movies.db");

// create table if not exists
db.run(`
  CREATE TABLE IF NOT EXISTS recommendations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_input TEXT NOT NULL,
    recommended_movies TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export default db;
