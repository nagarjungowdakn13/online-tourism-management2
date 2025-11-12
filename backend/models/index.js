const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  logging: false,
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.User = require("./User")(sequelize, Sequelize);
db.TourPackage = require("./TourPackage")(sequelize, Sequelize);
db.Booking = require("./Booking")(sequelize, Sequelize);
db.Payment = require("./Payment")(sequelize, Sequelize);
db.CustomRequest = require("./CustomerRequest")(sequelize, Sequelize);

// Relationships
db.User.hasMany(db.Booking);
db.Booking.belongsTo(db.User);

db.TourPackage.hasMany(db.Booking);
db.Booking.belongsTo(db.TourPackage);

db.User.hasMany(db.CustomRequest);
db.CustomRequest.belongsTo(db.User);

db.Booking.hasOne(db.Payment);
db.Payment.belongsTo(db.Booking);

module.exports = db;
