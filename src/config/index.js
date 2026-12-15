require('dotenv').config();

if (!process.env.JWT_SECRET) throw new Error('Hiányzik a JWT_SECRET!');   // ← ÚJ



module.exports = {
    port: Number(process.env.PORT) || 3000,
    db: {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        name: process.env.DB_NAME || 'user_api',
        user: process.env.DB_USER || 'root',
        pass: process.env.DB_PASS || '',
        logging: process.env.DB_LOGGING === 'true',
        ssl: process.env.DB_SSL === 'true',  // TODO: 261215 rétegszabályok miatt ezt inkább ide mint a sequelize-ba! 
    },
    jwt: {
        secret: process.env.JWT_SECRET,
        expiresIn: process.env.JWT_EXPIRES_IN || '1h'
    }
};