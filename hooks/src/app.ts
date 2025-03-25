// import { addDays, addMonths } from 'date-fns';
import { Hono } from 'hono'
// import db from './mongodb/db';
import {
  HTTPException
} from 'hono/http-exception'
import { connectReturnType } from "../../server/mongo/connexions";
// import { env } from 'bun';
import { logger } from "hono/logger"
import paypal from './paypal';
import db from '../../server/mongo/db';
import rentOperations from './rentOperations';

export let collections: connectReturnType;


const app = new Hono()

app.use("*", logger())

app.use(async (c, next) => {
  try {
    await db.connectToGamesDB(
      (c: connectReturnType) => {
        collections = c
      }
    )

    await next()
    console.count("first")
  } catch (error) {
    return c.text('server error', 500);
  }

})


app.route("/payPalHooks", paypal)
app.route("/rentOperations", rentOperations)

app.onError(async (error, c) => {
  // await db.logs.store(error)
  await db.logs.store(error)

  throw new HTTPException(500)

})

export default app





