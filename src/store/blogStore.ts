import { create } from "zustand";

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  author: string;
  image: string;
  readTime: string;
  featured: boolean;
}

interface BlogStore {
  posts: BlogPost[];
  getPostById: (id: number) => BlogPost | undefined;
}

const posts: BlogPost[] = [
  {
    id: 1,
    title: "Before you send your ChopASAP order",
    excerpt:
      "A quick checkout review can help make sure your meal choices and delivery details are right.",
    content: `# Before you send your ChopASAP order

Take a moment to review your order before submitting it. Confirm the meals, quantities, delivery address, contact phone number, and total shown at checkout.

## What happens after checkout?

Submitting checkout creates an order request. The restaurant still needs to confirm it, so check the Orders screen for updates. If checkout offers a WhatsApp handoff, review the prepared message and send it to the intended recipient.

## Keep your order reference

Your order reference helps support find the right request if you need to ask a question or report a problem. If an order appears pending, contact the restaurant or support before submitting a duplicate.`,
    category: "Tips",
    date: "Dec 3, 2026",
    author: "ChopASAP Support",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&h=650&fit=crop",
    readTime: "2 min read",
    featured: true,
  },
  {
    id: 2,
    title: "Make delivery details easy to follow",
    excerpt:
      "A reachable phone number and clear address help the restaurant and delivery team coordinate your order.",
    content: `# Make delivery details easy to follow

When placing a delivery order, enter an address that is as specific as you can. Add a nearby landmark or useful direction if it helps someone find the location.

## Keep contact details current

Use a phone number where you can be reached about the order. If someone else will receive a gift order, check that you have permission to share their delivery details and that they can receive the delivery.

## Add only useful instructions

Use the delivery note for practical directions. Avoid adding passwords, payment PINs, or other sensitive information. If your address changes after submitting an order, contact support promptly and include the order reference.`,
    category: "Tips",
    date: "Dec 3, 2026",
    author: "ChopASAP Support",
    image:
      "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?q=80&w=1000&h=650&fit=crop",
    readTime: "2 min read",
    featured: false,
  },
  {
    id: 3,
    title: "Check your rewards before checkout",
    excerpt:
      "See your current points, monthly order progress, and the redemption conditions from your ChopASAP profile.",
    content: `# Check your rewards before checkout

If rewards are available to your account, your profile shows your current points and any monthly progress. The checkout screen shows the reward or points redemption options that apply to the order.

## Review the conditions shown in the app

Eligibility, available rewards, and redemption limits can depend on the rules displayed in your account. Review those details before placing an order, and check the final total at checkout.

For questions about a reward or points balance, contact support and include the phone number registered to your account. Do not share a password or verification code.`,
    category: "Updates",
    date: "Dec 3, 2026",
    author: "ChopASAP Support",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000&h=650&fit=crop",
    readTime: "2 min read",
    featured: false,
  },
];

export const useBlogStore = create<BlogStore>((_, get) => ({
  posts,
  getPostById: (id: number) => get().posts.find((post) => post.id === id),
}));
