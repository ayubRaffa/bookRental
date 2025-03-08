import { createFactory, createMiddleware } from 'hono/factory'
import context from '../context'
import { jwt } from 'hono/jwt'


const secret = Bun.env.JWT_SECRET!


export const authUser = createMiddleware<context>(async (c, next) => {
  console.log('c.req.header()', c.req.header())
  const jwtMiddleware = jwt({
    secret,
    cookie: "Set-Cookie",
  })
  
  return jwtMiddleware(c, next)
})