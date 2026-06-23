const express = require("express");
const expressFileUpload = require("express-fileupload");
const cors = require("cors");
const routes = require("../routers/index.router");

module.exports = ({ app }) => {
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(expressFileUpload());

  // load routers
  routes(app);
};
