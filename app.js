import express from "express";
import swaggerUi from 'swagger-ui-express';
import fs from "fs";

const app = express();
app.use(express.json());

const swaggerDocument = JSON.parse(
    fs.readFileSync(new URL('./openapi.json', import.meta.url), 'utf8')
);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`Listening on port ${port}`));