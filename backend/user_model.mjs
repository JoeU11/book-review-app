import * as queries from './database_setup.mjs'
import jwt from 'jsonwebtoken';

async function login(request, response) {
  const { name, password } = request.body;

  const user = queries.findUser.get(name)

  if (!user) {
    return response.status(404).json({ error: 'User not found' });
  }

  const validPassword = user.password === password;

  if (!validPassword) {
    return response.status(401).json({
      message: 'Invalid credentials'
    });
  }

  const token = jwt.sign(
    {
      id: user.id,
      name: user.name
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '2h'
    }
  );

  response.json({ token });
}


export { login }