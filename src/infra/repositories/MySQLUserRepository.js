import { IUserRepository } from '../../domain/ports/IUserRepository.js';
import { User } from '../../domain/entities/User.js';

export class MySQLUserRepository extends IUserRepository {
    constructor(db){
        super();
        this.db = db;
    }

    async findById(id){
        const rows = await this.db.query('SELECT user_id, first_name, last_name, email_address FROM users WHERE id = ?', [id]);
        if(rows.length === 0) return null;
        return new User(rows[0]);
    }

    async list(){
        const rows = await this.db.query('SELECT id_user, first_name, last_name, email_address FROM users');
        return rows.map(row => new User(r));
    }


    async create(user){
        const result = await this.db.query('INSERT INTO users (first_name, last_name, email_address, phone_number, password_hash) VALUES (?, ?, ?, ?, ?)',[user.first_name, user.last_name, user.email_address, user.phone_number, user.password_hash]);
        return new User({ user_id: result.insertId, ...user });
    }
}