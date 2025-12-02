import React from 'react'
import { motion } from 'framer-motion'


const PACKAGES = [
{
id: 'starter',
name: 'Starter',
price: 'KD 799',
features: ['1–3 page site', 'Basic SEO', 'Contact form', '1 revision']
},
{
id: 'business',
name: 'Business',
price: 'KD 1,999',
features: ['Up to 8 pages', 'CMS integration', 'Performance optimised', '3 revisions']
},
{
id: 'premium',
name: 'Premium',
price: 'KD 4,500',
features: ['Custom UI', 'Advanced integrations', 'Ongoing support', 'Unlimited revisions']
},
{
id: 'ecom',
name: 'E-commerce',
price: 'Custom',
features: ['Product catalogue', 'Payments', 'Inventory', 'Shipping setup']
}
]


export default function Packages() {
return (
<div>
<header className="mb-8">
<h1 className="text-4xl font-bold">Packages</h1>
<p className="text-gray-600 dark:text-gray-300 mt-2">Choose a starting point — everything can be customised.</p>
</header>


<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
{PACKAGES.map((p) => (
<motion.article
key={p.id}
whileHover={{ y: -6 }}
className="rounded-2xl p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow"
>
<h3 className="text-xl font-semibold mb-2">{p.name}</h3>
<div className="text-2xl font-bold mb-4">{p.price}</div>
<ul className="text-sm mb-6 space-y-1 text-gray-600 dark:text-gray-300">
{p.features.map((f) => (
<li key={f}>• {f}</li>
))}
</ul>
<a href="/contact" className="btn-primary block text-center">Get Started</a>
</motion.article>
))}
</div>
</div>
)
}