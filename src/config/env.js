

import 'dotenv/config';



export const env = {

    DB_HOST: process.env.DB_HOST,
    DB_PORT: process.env.DB_PORT,
    DB_USER: process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_NAME: process.env.DB_NAME,
    DB_CONN_LIMIT: process.env.DB_CONN_LIMIT,
    PORT: process.env.PORT || 3000,
};

