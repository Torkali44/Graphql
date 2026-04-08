const jwt = require("jsonwebtoken");
const SECRET = "mysecretkey";

module.exports = ({ req }) => {
  const token = req.headers.authorization || "";

  if (token) {
    try {
      const user = jwt.verify(token, SECRET);
      return { user };
    } catch {
      return {};
    }
  }
};