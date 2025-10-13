module.exports = (sequelize, DataTypes) => {
  const CustomRequest = sequelize.define(
    "CustomRequest",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      name: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false },
      details: { type: DataTypes.TEXT, allowNull: false },
    },
    {}
  );
  return CustomRequest;
};
