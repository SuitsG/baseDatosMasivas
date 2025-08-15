import mysql from 'mysql2/promise';
import { IDatabase } from '../../domain/ports/IDatabase.js';


export class MySQLConnection extends IDatabase {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    static async fromEnv(env) {
        const pool = await mysql.createPool({
            host: env.DB_HOST,
            port: Number(env.DB_PORT),
            user: env.DB_USER,
            password: env.DB_PASSWORD,
            database: env.DB_NAME,
            waitForConnections: true,
            connectionLimit: Number(env.DB_CONN_LIMIT || 10),
        });
        return new MySQLConnection(pool);
    }

    async query(sql, params = []) {
        const [rows] = await this.pool.query(sql, params);
        return rows;
    }

    async begin() {
        this.connTx = await this.pool.getConnection();
        await this.connTx.beginTransaction();
    }

    async commit(){
        await this.connTx.commit();
        this.connTx.release();
        this.connTx = null;
    }

    async rollback(){
        await this.connTx.rollback();
        this.connTx.release();
        this.connTx = null;
    }

    // Consult in intro if exist if not use pool
    async exec(sql, params = []){
        const conn = this.connTx ?? this.pool;
        const [rows] = await conn.query(sql, params);
        return rows;
    }

    async close(){
        await this.pool.end();
    }
}




