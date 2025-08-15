export class User {
    constructor({user_id = null, first_name, last_name, email_address, phone_number, password_hash} ) {
        this.user_id = user_id;
        this.first_name = first_name;
        this.last_name = last_name;
        this.email_address = email_address;
        this.phone_number = phone_number;
        this.password_hash = password_hash;
    }
}