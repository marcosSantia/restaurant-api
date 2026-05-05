const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Restaurant API',
      version: '1.0.0',
      description: 'API para gestión de pedidos'
    },
    servers: [
      {
        url: 'http://localhost:3000'
      }
    ],

    // 🔥 ESTO ES LO QUE TE FALTA
    components: {
      schemas: {
        CreateOrder: {
          type: 'object',
          required: ['customerName', 'items'],
          properties: {
            customerName: {
              type: 'string',
              example: 'Marcos'
            },
            items: {
              type: 'array',
              items: {
                type: 'string'
              },
              example: ['pizza', 'empanadas']
            }
          }
        },

        UpdateOrder: {
          type: 'object',
          properties: {
            customerName: {
              type: 'string'
            },
            items: {
              type: 'array',
              items: {
                type: 'string'
              }
            },
            status: {
              type: 'string',
              example: 'listo'
            }
          }
        },

        Order: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              example: '69f9927e41cd5fba56512e59'
            },
            customerName: {
              type: 'string'
            },
            items: {
              type: 'array',
              items: {
                type: 'string'
              }
            },
            status: {
              type: 'string'
            },
            createdAt: {
              type: 'string',
              format: 'date-time'
            }
          }
        }
      }
    }
  },

  apis: ['./routes/*.js']
};

const specs = swaggerJsdoc(options);

module.exports = specs;