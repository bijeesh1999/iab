import userSchema from "../model/user.schema.js";

export const findUserByEmail = async ({ email }) => {
  const user = await userSchema
    .findOne({ email })
    .select(
      "+authentication.password +authentication.salt +authentication.token"
    );

  return user;
};


