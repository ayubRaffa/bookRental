import { createFactory, createMiddleware } from 'hono/factory'
import context from '../context'
import { jwt } from 'hono/jwt'


const secret = Bun.env.JWT_SECRET!


export const authUser = createMiddleware<context>(async (c, next) => {
  const jwtMiddleware = jwt({
    secret,
  })
  return jwtMiddleware(c, next)
})