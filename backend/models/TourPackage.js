module.exports = (sequelize, DataTypes) => {
  const TourPackage = sequelize.define(
    "TourPackage",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      destination: { type: DataTypes.STRING, allowNull: false },
      duration: { type: DataTypes.INTEGER, allowNull: false }, // days
      cost: { type: DataTypes.FLOAT, allowNull: false },
      itinerary: { type: DataTypes.TEXT, allowNull: false },
      image: { type: DataTypes.STRING, allowNull: true }, // optional
    },
    {}
  );
  return TourPackage;
};
