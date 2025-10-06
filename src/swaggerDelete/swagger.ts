import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { Express } from "express";

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My Node Api",
      version: "1.0.0",
      description: "Api для node backend",
      contact: {
        name: "Api support",
        email: "supp@ss.com",
      },
    },
    servers: [{ url: "http://localhost:5000", desciption: "Dev server" }],
    components: {
      schemas: {
        Twit: {
          type: "object",
          required: ["content", "author"],
          properties: {
            id: {
              type: "string",
              format: "uuid",
              description: "Уникальный идентификатор твита",
            },
            content: {
              type: "string",
              description: "Содержание твита",
              maxLength: 280,
            },
            author: {
              type: "string",
              description: "Автор твита",
              maxLength: 50,
            },
            likes: {
              type: "integer",
              description: "Количество лайков",
              minimum: 0,
              default: 0,
            },
            created_at: {
              type: "string",
              format: "date-time",
              description: "Дата создания",
            },
          },
        },
        Error: {
          type: "object",
          properties: {
            message: {
              type: "string",
              description: "Сообщение об ошибке",
            },
            errors: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  field: {
                    type: "string",
                  },
                  message: {
                    type: "string",
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.ts", "./src/controllers/**/*ts"],
};

const specs = swaggerJSDoc(options);

const setupSwagger = (app: Express) => {
  app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(specs, {
      explorer: true,
      customCss: ".swagger-ui .topbar { display: none }",
    })
  );
};
