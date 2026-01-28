const express = require('express');
require('dotenv').config();
const swaggerUi = require('swagger-ui-express');
const swaggerJSDoc = require('swagger-jsdoc');
const swaggerConfig = require('./config/swagger.config')
const db = require('./db/models')

//Routes
const { user, comment, image, post, tag } = require('./routes');

const app = express();

app.use(express.json());

app.use('/users', user);
app.use('/posts', post);
app.use('/images', image);
app.use('/comments', comment);
app.use('/tags', tag);

const PORT = process.env.PORT;

const swaggerDocs = swaggerJSDoc(swaggerConfig);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.listen(PORT, () => {
    console.log(`ready in port ${PORT}`);
    db.sequelize.sync({})
});

