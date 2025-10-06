import { hashPassword } from "../utils/hash.js";

export const createUser = async (request, reply) => {
  const { name, email, password } = request.body;

  //below line is if we are declaring controller functionality in same file as route
  // const userCollection = fastify.mongo.db.collection("users");

  const userCollection = request.server.mongo.db.collection("users");

  const userCheck = await userCollection.findOne({ email: email });

  if (userCheck) {
    return reply.code(400).send({ message: "User already exists!" });
  }

  const encryptedPass = await hashPassword(password);

  const result = await userCollection.insertOne({
    name,
    email,
    encryptedPass,
  });

  request.server.log.info("User created");
  const userDetails = await userCollection.findOne(
    {
      _id: new Object(result?.insertedId),
    },
    { projection: { name: 1, email: 1 } }
  );
  reply.send({ message: "User created!", userDetails });
};

export const getAllUsers = async (request, reply) => {
  const userCollection = request.server.mongo.db.collection("users");
  const users = await userCollection
    .find(
      {},
      {
        projection: { name: 1, email: 1 },
      }
    )
    .toArray();

  reply.send(users);
};

export const getUserById = async (request, reply) => {
  const id = new request.server.mongo.ObjectId(request.params.id);

  if (!id) {
    return reply.code(400).send({ message: "Invalid request!" });
  }
  const userCollection = await request.server.mongo.db.collection("users");

  const user = await userCollection.findOne(
    { _id: id },
    {
      projection: { name: 1, email: 1 },
    }
  );
  if (!user) return reply.code(404).send({ message: "User not found!" });

  reply.send(user);
};

export const updateUser = async (request, reply) => {
  const id = new request.server.mongo.ObjectId(request.params.id);

  const { name } = request.body;

  let updateObj = {};

  if (name) {
    updateObj.name = name;
  }

  if (!id) {
    return reply.code(400).send({ message: "Invalid request!" });
  }
  const userCollection = await request.server.mongo.db.collection("users");

  const user = await userCollection.findOneAndUpdate(
    { _id: id },
    { $set: updateObj },
    { returnDocument: "after", projection: { name: 1, email: 1 } }
  );

  reply.send(user);
};

export const deleteUser = async (request, reply) => {
  const id = new request.server.mongo.ObjectId(request.params.id);

  if (!id) {
    return reply.code(400).send({ message: "Invalid request!" });
  }
  const userCollection = await request.server.mongo.db.collection("users");

  await userCollection.findOneAndDelete({ _id: id });

  reply.send({ message: "User deleted!" });
};
