import {Model, DataTypes} from "sequelize";
import {sequelize} from '../config/database.js';
import crypto from 'crypto-js';
import Event from './Event.js'

class User extends Model {
}
User.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    firstName: {
        type: DataTypes.STRING,
        allowNull: false
    },
   lastName: {
        type: DataTypes.STRING,
       allowNull: false,
   },
    email:{
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        set(value){
            const hash = crypto.createHash('md5').update(value).digest('hex');
            this.setDataValue('password', hash);
        }
    },
    sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: true
})
User.hasMany(Event, {foreignKey: 'creatorId'});
Event.belongsTo(User, {as:  {creator}, foreignKey: 'creatorId'});



export default User;
