import swaggerJsDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Chat Katalis API",
      version: "1.0.0",
      description: "Dokumentasi API untuk sistem Chat Katalis",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  },
  apis: ["./routes/*.js"], // Path ke file routes yang punya dokumentasi Swagger
};

const swaggerSpec = swaggerJsDoc(options);

export default (app) => {
  app.use("/", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
