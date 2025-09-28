import http from 'http';
import app from './app.js';
import { ENV } from './config/env.js';
import { connectDB } from './config/db.js';

async function bootstrap() {
    try {
        await connectDB();
        const server = http.createServer(app);
        server.listen(ENV.PORT,()=>{
            console.log(`Server listening on http://localhost${ENV.PORT}`);
        });
    } catch (error) {
         console.error("🚨 Bootstrap error:", err);
    process.exit(1);
    }
}

bootstrap();