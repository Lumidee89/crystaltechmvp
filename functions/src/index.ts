import * as functions from "firebase-functions";
import fetch from "node-fetch";
import corsLib from "cors";

const cors = corsLib({ origin: true });

const PAYSTACK_SECRET_KEY = "sk_test_2751278f9108c6c556324e72f80751cfbcd20e7e"; // Your Paystack secret

export const createPaystackTransaction = functions.https.onRequest((req, res) => {
  cors(req, res, async () => {
    try {
      const { email, amount } = req.body;

      if (!email || !amount) {
        return res.status(400).send({ error: "Missing email or amount" });
      }

      const response = await fetch("https://api.paystack.co/transaction/initialize", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          amount: Math.round(amount * 100), // convert Naira to kobo
          callback_url: "https://your-redirect-url.com", // optional
        }),
      });

      const data: any = await response.json();

      if (!data.status) {
        return res.status(400).send({ error: data.message });
      }

      // Return authorization URL & reference to frontend
      return res.status(200).send({
        authorizationUrl: data.data.authorization_url,
        reference: data.data.reference,
      });
    } catch (err: any) {
      return res.status(500).send({ error: err.message });
    }
  });
});
