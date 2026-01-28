require('dotenv').config();

const swaggerOptions = {
    swaggerDefinition: {
        openapi: '3.0.0',
        info: {
            title: 'Red Anti-Social API',
            version: '1.0.0',
            description: 'Social media API for persistence strategy implementation',
        },
        servers: [
            {
                url: `http://localhost:${process.env.PORT || 3000}`,
                description: 'Development server'
            }
        ],
        tags: [
            {
                name: 'Users',
                description: 'User management endpoints'
            },
            {
                name: 'Posts',
                description: 'Post management endpoints'
            },
            {
                name: 'Comments',
                description: 'Comment management endpoints'
            },
            {
                name: 'Tags',
                description: 'Tag management endpoints'
            },
            {
                name: 'Images',
                description: 'Image upload and management endpoints'
            }
        ]
    },
    apis: ['./src/routes/*.js'] // Path to API route files with Swagger documentation
};

module.exports = swaggerOptions;