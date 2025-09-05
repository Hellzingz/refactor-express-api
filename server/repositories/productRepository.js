import { ObjectId } from "mongodb";
import { db } from "../utils/db.js";

const collection = db.collection("product");

const ProductReposity = {
  findAll: async (query = {}) => {
    return await collection.find(query).limit(10).toArray();
  },

  findById: async (id) => {
    return await collection.findOne({ _id: new ObjectId(id) });
  },

  create: async (dataWithStamp) => {
    return await collection.insertOne(dataWithStamp);
  },
  update: async (productId, dataWithStamp) => {
    return await collection.updateOne({ productId }, { $set: dataWithStamp });
  },
  delete: async (id) => {
    return await collection.deleteOne({ _id: new ObjectId(id) });
  },
};

export default ProductReposity;
