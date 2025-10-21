import db from "configs/database";
import { DataTypes } from "sequelize";
import User from "./user.model";

const ShortLink = db.define(
  "short_links",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    original_url: {
      type: DataTypes.TEXT("long"),
      allowNull: false,
    },
    short_url: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    count_click: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    freezeTableName: true,
  },
);

ShortLink.belongsTo(User, {
  foreignKey: "user_id",
});

User.hasMany(ShortLink, {
  foreignKey: "user_id",
});

export default ShortLink;
