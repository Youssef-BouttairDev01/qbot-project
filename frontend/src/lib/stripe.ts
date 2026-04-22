import { loadStripe, Stripe } from '@stripe/stripe-js';

let stripePromise: Promise<Stripe | null>;

const getStripe = (): Promise<Stripe | null> => {
  if (!stripePromise) {
    const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
    console.log('🔑 Stripe publishable key:', publishableKey ? '✅ Loaded' : '❌ Missing');
    if (!publishableKey) {
      console.error('Missing VITE_STRIPE_PUBLISHABLE_KEY in .env file');
      return Promise.resolve(null);
    }
    stripePromise = loadStripe(publishableKey);
  }
  return stripePromise;
};

export default getStripe;