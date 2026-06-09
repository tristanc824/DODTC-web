import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getCourseBySlug } from "@/data/courses";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-05-27.dahlia",
});

export async function POST(req: NextRequest) {
  try {
    const { slugs } = (await req.json()) as { slugs: string[] };

    if (!slugs?.length) {
      return NextResponse.json({ error: "No courses provided" }, { status: 400 });
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3001";

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

    for (const slug of slugs) {
      const course = getCourseBySlug(slug);
      if (!course?.price) continue;

      lineItems.push({
        price_data: {
          currency: "usd",
          product_data: {
            name: course.title,
            description: course.shortDesc,
            images: [`${appUrl}${course.image}`],
          },
          unit_amount: course.price * 100,
        },
        quantity: 1,
      });
    }

    if (!lineItems.length) {
      return NextResponse.json({ error: "No purchasable courses found" }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: "https://lms.dodtc.com",
      cancel_url: `${appUrl}/checkout`,
      billing_address_collection: "required",
      custom_text: {
        submit: {
          message: "After payment you will be redirected to the DoDTC LMS to access your course.",
        },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
