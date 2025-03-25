import { Hono } from "hono";
import { createMiddleware } from "hono/factory";
import context from "../context";
import {
  HTTPException
} from 'hono/http-exception'
import { t } from "../app";

const roles = ["user", "agent", "admin"] as const

export default createMiddleware<context>(async (c, next) => {
  const { role } = c.get("jwtPayload")

  if (roles.indexOf(role) >= 1)
    return next()

  new HTTPException(401, { message: t("//todo", "not authorized to access this route, please contact support") })

})