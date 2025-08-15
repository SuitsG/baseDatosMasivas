export class UserService {
    constructor(userRepo){
        this.userRepo = userRepo;
    }


    async registerUser({ first_name, last_name, email_address, phone_number, password_hash }){


        if (!first_name?.trim() || !last_name?.trim() || !email_address?.trim() || !phone_number?.trim() || !password_hash?.trim()) {
            throw new Error('All fields are required');
        }
        return await this.userRepo.create({ first_name, last_name, email_address, phone_number, password_hash });
    }


    async getUser(id){
        return this.userRepo.findById(id);
    }

    async listUsers(){
        return this.userRepo.list();
    }
}