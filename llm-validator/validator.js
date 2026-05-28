const { z } = require("zod");

const userSchema = z.object({
  name: z.string(),
  age: z.number(),
});

module.exports = userSchema;