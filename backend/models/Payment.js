module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define(
    "Payment",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      amount: { type: DataTypes.FLOAT, allowNull: false },
      stripePaymentId: { type: DataTypes.STRING, allowNull: false },
      status: {
        type: DataTypes.ENUM("pending", "succeeded", "failed"),
        defaultValue: "pending",
      },
    },
    {}
  );
  return Payment;
};
