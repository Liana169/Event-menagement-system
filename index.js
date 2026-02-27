import express from 'express';
import { sequelize } from './config/database.js';
import Socket from './services/Socket.js';
;


import authRoutes from './routes/userRouter.js';
import eventRoutes from './routes/eventRouter.js';
const app = express();
const server = http.createServer(app);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

Socket.init(server);

app.use('/auth', authRoutes);
app.use('/events', eventRoutes);

const PORT = 3000;
sequelize.sync({ force: false }).then(() => {
    console.log('database connection succeeded:');
    server.listen(PORT, () => {
        console.log(`server is running http://localhost:${PORT} port`);
    });
}).catch(err => {
    console.error('database error:', err);
});