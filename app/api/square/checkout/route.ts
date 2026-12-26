import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { SquareClient, SquareEnvironment } from "square";
export async function POST(request:Request){try{
 const {productId}=await request.json();const supabase=await createClient();const {data:product}=await supabase.from("products").select("id,name,description,price_cents,product_type,is_active").eq("id",productId).single();
 if(!product||product.product_type!=="square_direct"||!product.is_active||!Number.isInteger(product.price_cents))return NextResponse.json({error:"Product unavailable"},{status:404});
 const token=process.env.SQUARE_ACCESS_TOKEN;const location=process.env.NEXT_PUBLIC_SQUARE_LOCATION_ID;if(!token||!location)return NextResponse.json({error:"Square checkout is not configured yet."},{status:503});
 const client=new SquareClient({token,environment:process.env.SQUARE_ENVIRONMENT==="production"?SquareEnvironment.Production:SquareEnvironment.Sandbox});
 const result=await client.checkout.paymentLinks.create({idempotencyKey:crypto.randomUUID(),quickPay:{name:product.name,priceMoney:{amount:BigInt(product.price_cents),currency:"USD"},locationId:location},checkoutOptions:{redirectUrl:(process.env.NEXT_PUBLIC_SITE_URL||new URL(request.url).origin)+"/store?checkout=complete"}});
 const url=result.paymentLink?.url;if(!url)throw new Error("Square did not return a checkout URL.");return NextResponse.json({url});
 }catch(error){console.error("Square checkout error",error);return NextResponse.json({error:"Unable to start checkout. Please try again later."},{status:500});}}
