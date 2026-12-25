"use server";

import { Resend } from "resend";

const categories = new Map([
  ["retail","Retail store"], ["wholesale","Wholesale and distribution"],
  ["manufacturing","Manufacturing"], ["services","Services"]
]);

export async function requestDemo(data: FormData) {
  const field = (name:string) => String(data.get(name) ?? "").trim();
  const name = field("name");
  const email = field("email");
  const phone = field("phone");
  const industry = categories.get(field("industry"));
  if (field("website") || !industry || !name || name.length > 100 ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 254 ||
      !/^[+()0-9 -]{7,25}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g,""))) {
    return {success:false, message:"Check your name, phone, email and business type."};
  }
  const failure = {success:false, message:"We could not send the request. Please try again or email our sales team."};
  if (!process.env.RESEND_API_KEY) return failure;
  try {
    const sender = process.env.DEMO_FROM_EMAIL || "demo@inexterpsolutions.com";
    const result = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from:"iNextERP Website <"+sender+">",
      to:["sales@inexterpsolutions.com"],
      replyTo:email,
      subject:"New website demo request",
      text:["Name: "+name,"Phone: "+phone,"Email: "+email,"Business type: "+industry].join("\n")
    });
    if (result.error || !result.data?.id) return failure;
    return {success:true,message:"Request sent. Our sales team will contact you to arrange the demo."};
  } catch { return failure; }
}
