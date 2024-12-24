import axios from "axios";

const PayPalClientId = Bun.env.PAYPAL_CLIENT_ID!
const PayPalSecret = Bun.env.PAYPAL_SECRET!
const payPalBaseUrl = "https://sandbox.paypal.com"
const brand_name = "chapiterWahd"

let access_token: string

async function generateAccessToken() {
  const auth = Buffer.from(PayPalClientId + ":" + PayPalSecret).toString("base64")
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
    .catch((error) => console.error(error));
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
  start_time: string
}

export default {
  async createSubscription({ plan_id, _id, email }: { plan_id: string, _id: string, email: string }) {
    access_token ||= await generateAccessToken()
    console.log("🚀 ~ .post ~ access_token:", access_token)
    return await axios.post('https://api-m.sandbox.paypal.com/v1/billing/subscriptions',
      {
        "plan_id": plan_id,
        "custom_id": _id,
        "shipping_amount": {
          "currency_code": "USD",
          "value": "0.00"
        },
        "subscriber": {
          "name": { "given_name": "John", "surname": "Doe" },// !
          "email_address": email,
          // "shipping_address": {
          //   "name": { "full_name": "John Doe" },
          //   "address": {
          //     "address_line_1": "2211 N First Street",
          //     "address_line_2": "Building 17",
          //     "admin_area_2": "San Jose",
          //     "admin_area_1": "CA",
          //     "postal_code": "95131",
          //     "country_code": "US"
          //   }
          // }
        },
        "application_context": {
          brand_name,
          "locale": "en-US",
          "shipping_preference": "NO_SHIPPING",
          "user_action": "SUBSCRIBE_NOW",
          "payment_method": {
            "payer_selected": "PAYPAL",
            "payee_preferred": "IMMEDIATE_PAYMENT_REQUIRED"
          },
          "return_url": "http://localhost:5173/returnUrl",
          "cancel_url": "http://localhost:5173/cancelUrl"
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
        return response.data.id as string
      })
  },
  async subscriptionDetails(subscription_id: string): Promise<subscription> {
    access_token ||= await generateAccessToken()
    return await axios.get(`https://api-m.paypal.com/v1/billing/subscriptions/${subscription_id}`,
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
      console.log('e', res)
      const d = res.data
      return {
        custom_id: d.start_time,
        next_billing_time: d.next_billing_time,
        id: d.id,
        status: d.status,
        plan_id: d.plan_id,
        start_time: d.start_time,
        full_name: d.shipping_address.name.full_namen
      }
    })

  }
}
