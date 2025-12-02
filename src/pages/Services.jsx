import React from 'react'
import { motion } from 'framer-motion'


const services = [
{
id: 'design',
title: 'Website Design & Development',
summary: 'Responsive, accessible, fast websites built with React and modern tooling.',
bullets: [
'Responsive UI & performance optimised',
'CMS integrations (Headless, WordPress, Sanity)',
'E-commerce builds with tailored checkout flows'
]
},
{
id: 'ai',
title: 'AI Chatbots & Automation',
summary: 'Conversational UX, automation pipelines and integrations to save time.',
bullets: ['Conversational design', 'API integrations', 'Automated workflows & analytics']
},
{
id: 'brand',
title: 'Branding & Visual Identity',
summary: 'Logo systems, visual language, and brand guidelines for consistency.',
bullets: ['Logo & mark', 'Color systems', 'Brand guidelines & templates']
},
{
id: 'research',
title: 'User Research & Testing',
summary: 'Qualitative and quantitative research to guide product decisions.',
bullets: ['User interviews', 'Usability testing', 'A/B testing & analysis']
}
]


export default function Services() {
return (
<div>
<header className="mb-8">
<h1 className="text-4xl font-bold">Our Services</h1>
<p className="text-gray-600 dark:text-gray-300 mt-2">Full-stack digital product services for ambitious teams.</p>
</header>


<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{services.map((s, i) => (
<motion.section
key={s.id}
initial={{ opacity: 0, y: 8 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: i * 0.06 }}
whileHover={{ scale: 1.02 }}
className="p-6 rounded-xl bg-gray-50 dark:bg-zinc-900 shadow-sm"
>
<h3 className="text-2xl font-semibold mb-2">{s.title}</h3>
<p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{s.summary}</p>
<ul className="list-disc pl-5 text-sm text-gray-600 dark:text-gray-300 space-y-1">
{s.bullets.map((b) => (
<li key={b}>{b}</li>
))}
</ul>
</motion.section>
))}
</div>
</div>
)
}