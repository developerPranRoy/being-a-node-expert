import dotenv from 'dotenv';
import * as path from 'node:path';
dotenv.config({ path: path.join(process.cwd(), ".env") });
const config = {
    connectionString: process.env.CONNECTIONSTRING,
    port: process.env.PORT,
};
export default config;
//# sourceMappingURL=index.js.map