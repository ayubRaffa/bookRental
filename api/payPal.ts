import axios from "axios";
import { HTTPException } from 'hono/http-exception'
import { ObjectId } from "mongodb";
import { SUBSCRIPTION } from "../@types/types";
import { APP_INFO } from "../utils/constants";
import db from "../server/mongo/db";


const PayPalClientId = Bun.env.PAYPAL_CLIENT_ID!
const PayPalSecret = Bun.env.PAYPAL_SECRET!
const payPalBaseUrl = "https://api-m.sandbox.paypal.com"

const auth = Buffer.from(PayPalClientId + ":" + PayPalSecret).toString("base64")
let access_token: string

async function generateAccessToken() {
  const myHeaders = new Headers();
  myHeaders.append("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:131.0) Gecko/20100101 Firefox/131.0");
  myHeaders.append("Accept", "*/*");
  myHeaders.append("Accept-Language", "en-US,en;q=0.5");
  myHeaders.append("Accept-Encoding", "gzip, deflate, br, zstd");
  myHeaders.append("Referer", "https://www.goodreads.com/");
  myHeaders.append("content-type", "application/x-www-form-urlencoded");
  myHeaders.append("X-Api-Key", "da2-xpgsdydkbregjhpr6ejzqdhuwy");
  myHeaders.append("Origin", "https://www.goodreads.com");
  myHeaders.append("DNT", "1");
  myHeaders.append("Connection", "keep-alive");
  myHeaders.append("Sec-Fetch-Dest", "empty");
  myHeaders.append("Sec-Fetch-Mode", "cors");
  myHeaders.append("Sec-Fetch-Site", "cross-site");
  myHeaders.append("Sec-GPC", "1");
  myHeaders.append("Priority", "u=4");
  myHeaders.append("Authorization", `Basic ${auth}`);

  const urlencoded = new URLSearchParams();
  urlencoded.append("grant_type", "client_credentials");


  const access_token = await fetch("https://api-m.sandbox.paypal.com/v1/oauth2/token", {
    method: "POST",
    headers: myHeaders,
    body: urlencoded,
    redirect: "follow"
  })
    .then((response) => response.json())
    .then((result) => result.access_token)
    .catch((error) => console.error(error.response));
  console.log("🚀 ~ generateAccessToken ~ access_token:", access_token)
  return access_token

}

interface subscription {
  status: "APPROVAL_PENDING" | "APPROVED" | "ACTIVE" | "SUSPENDED" | "CANCELLED" | "EXPIRED"
  status_change_note?: string
  status_update_time?: string
  id: string
  next_billing_time: string
  plan_id: string
  custom_id: string
  plan_overridden?: boolean
  create_time?: string,
  update_time?: string,

  start_time: string
}
interface createSubscription {
  "id": string//"I-BW452GLLEP1G",
  custom_id: string,
  "status": "APPROVAL_PENDING",
  "status_update_time": "2018-12-10T21:20:49Z",
  "plan_id": "P-5ML4271244454362WXNWU5NQ",
  "plan_overridden": false,
  "start_time": "2018-11-01T00:00:00Z",
  "quantity": "20",
  "shipping_amount": {
    "currency_code": "USD",
    "value": "10.00"
  },
  "subscriber": {
    "name": {
      "given_name": "John",
      "surname": "Doe"
    },
    "email_address": "customer@example.com",
    "payer_id": "2BBBB8YJQSCCC",
    "shipping_address": {
      "name": {
        "full_name": "John Doe"
      },
      "address": {
        "address_line_1": "2211 N First Street",
        "address_line_2": "Building 17",
        "admin_area_2": "San Jose",
        "admin_area_1": "CA",
        "postal_code": "95131",
        "country_code": "US"
      }
    }
  },
  "create_time": "2018-12-10T21:20:49Z",
  "links": [
    {
      "href": "https://www.paypal.com/webapps/billing/subscriptions?ba_token=BA-2M539689T3856352J",
      "rel": "approve",
      "method": "GET"
    },
    {
      "href": "https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G",
      "rel": "edit",
      "method": "PATCH"
    },
    {
      "href": "https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G",
      "rel": "self",
      "method": "GET"
    }
  ]
}
interface revise {

  plan_id: string//"P-5ML4271244454362WXNWU5NQ",
  "plan_overridden": boolean,

  "links": [
    {
      "href": "https://www.paypal.com/webapps/billing/subscriptions/update?ba_token=BA-2M539689T3856352J",
      "rel": "approve",
      "method": "GET"
    },
    {
      "href": "https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G",
      "rel": "edit",
      "method": "PATCH"
    },
    {
      "href": "https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G",
      "rel": "self",
      "method": "GET"
    },
    {
      "href": "https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G/cancel",
      "rel": "cancel",
      "method": "POST"
    },
    {
      "href": "https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G/suspend",
      "rel": "suspend",
      "method": "POST"
    },
    {
      "href": "https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G/capture",
      "rel": "capture",
      "method": "POST"
    }
  ]

}
interface suspend {
  //todo
}
interface reactivate {
  //todo
}

export default {
  subscription: {
    async create({ payPal_plan_id, email }: { payPal_plan_id: string, email: string }) {
      // console.log("🚀 ~ create ~ payPal_plan_id:", payPal_plan_id)
      access_token ||= await generateAccessToken()
      // console.log("🚀 ~ .post ~ access_token:", access_token)
      return await axios.post<createSubscription>(`${payPalBaseUrl}/v1/billing/subscriptions`,
        {
          "plan_id": payPal_plan_id,
          "custom_id": "subscriptionPayment",
          "shipping_amount": {
            "currency_code": "USD",
            "value": "0.00"
          },
          "subscriber": {
            // "name": { "given_name": "John", "surname": "Doe" },
            "email_address": email,
          },
          "application_context": {
            "brand_name": APP_INFO.name,
            // "locale": "en-US",
            "shipping_preference": "NO_SHIPPING",
            "user_action": "SUBSCRIBE_NOW",
            "return_url": "http://localhost:5173/user/plans",
            "cancel_url": "http://localhost:5173/user/plans"
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${access_token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            // 'PayPal-Request-Id': 'SUBSCRIPTION-21092019-001',
            'Prefer': 'return=representation'
          }
        })
        .then(response => {
          console.log('Subscription created successfully:', response.data);
          const data = response.data
          return data
        }).catch(er => {
          console.log('er.response', er.response)
          throw new HTTPException(500)
        })
    },
    async Details(subscription_id: string): Promise<subscription> {
      access_token ||= await generateAccessToken()
      return await axios.get(`${payPalBaseUrl}/v1/billing/subscriptions/${subscription_id}`,
        {
          params: {
            // fields:
          },
          headers: {
            'Authorization': `Bearer ${access_token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            // 'PayPal-Request-Id': 'SUBSCRIPTION-21092019-001',
            'Prefer': 'return=representation'
          }
        },
      ).then(res => {
        const d = res.data
        // db.logs.store({ res: res.data })

        return {
          custom_id: d.custom_id,
          next_billing_time: d.billing_info.next_billing_time,
          id: d.id,
          status: d.status,
          plan_id: d.plan_id,
          update_time: d.update_time,
          create_time: d.create_time,
          start_time: d.start_time,
          // full_name: d.shipping_address.name.full_nameaccess_token
        }
      }).catch((err) => {
        console.log("🚀 ~ subscriptionDetails ~ err:", err)

        throw new HTTPException(500)
      })

    },
    async revise(subscription_id: string, new_plan_id: string): Promise<revise> {
      access_token ||= await generateAccessToken()
      return await axios
        .post<revise>(`${payPalBaseUrl}/v1/billing/subscriptions/${subscription_id}/revise`,

          {
            plan_id: new_plan_id,
            "application_context": {

              "brand_name": APP_INFO.name,
              "shipping_preference": "NO_SHIPPING",
              "return_url": "https://example.com/returnUrl",
              "cancel_url": "https://example.com/cancelUrl"

            }

          },
          {
            headers: {
              'Authorization': `Bearer ${access_token}`,
              'Content-Type': 'application/json',
              "PayPal-Auth-Assertion": "AUTH-ASSERTION",
              'Accept': 'application/json',
              // 'PayPal-Request-Id': 'SUBSCRIPTION-21092019-001',
              'Prefer': 'return=representation'
            }
          }
        ).then(e => e.data)
        .catch(err => {
          console.log('err.response', err.response)
          throw new HTTPException(500, { message: "could not upgrade" })
        })

    },
    async reactivate(subscription_id: string): Promise<reactivate> {
      access_token ||= await generateAccessToken()
      return await axios
        .post<reactivate>(`${payPalBaseUrl}/v1/billing/subscriptions/${subscription_id}/activate`,

          {
            "reason": "Reactivating on customer request"
          },
          {
            headers: {
              'Authorization': `Bearer ${access_token}`,
              "PayPal-Auth-Assertion": "AUTH-ASSERTION",
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              // 'PayPal-Request-Id': 'SUBSCRIPTION-21092019-001',
              'Prefer': 'return=representation'
            }
          }
        ).then(e => e.data)
        .catch(err => {
          console.log('err.response', err.response)
          throw new HTTPException(500, { message: "could not process request" })
        })

    },
    async pause(subscription_id: string): Promise<suspend> {
      access_token ||= await generateAccessToken()
      return await axios
        .post<suspend>(`${payPalBaseUrl}/v1/billing/subscriptions/${subscription_id}/suspend`,

          {
            "reason": "Customer-requested pause"
          },
          {
            headers: {
              'Authorization': `Bearer ${access_token}`,
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              // 'PayPal-Request-Id': 'SUBSCRIPTION-21092019-001',
              'Prefer': 'return=representation'
            }
          }
        ).then(e => e.data)
        .catch(err => {
          console.log('err.response', err.response)
          throw new HTTPException(500, { message: "could not suspend" })
        })

    }
  }
}