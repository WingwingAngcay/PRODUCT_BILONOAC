module.exports = (sequelize, DataTypes) => {
  const Supplier = sequelize.define("Supplier", {
    supplier_id: {
      type: DataTypes.STRING,
      allowNull: false,
      primaryKey: true,
    },
    supplier_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    contact_num: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { isEmail: true },
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  Supplier.associate = (models) => {
    Supplier.hasMany(models.Product, {
      foreignKey: "supplier_id",
      as: "products",
    });
  };

  return Supplier;
};