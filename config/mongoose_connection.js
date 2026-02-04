const mongoose = require('mongoose');
const config = require('config');
const dbgr = require('debug')("development:mongoose");

// Using config to get the URI allows it to be dynamic (dev vs prod)
// Ensure you have a config/default.json or development.json with "MONGODB_URI" defined
mongoose
  .connect(`${config.get("MONGODB_URI")}/scatch`) 
  .then(function () {
    dbgr("connected");
  })
  .catch(function (err) {
    dbgr(err);
  });

module.exports = mongoose.connection;