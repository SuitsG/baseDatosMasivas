

export class IDatabase {
    async query(sql, params) { throw new Error('Not implemented');}
    async begin(){throw new Error('Not implemented');}
    async commit(){throw new Error('Not implemented');}
    async rollback(){throw new Error('Not implemented');}
    async close(){throw new Error('Not implemented');}
}