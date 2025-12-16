// import React from "react";

// export default function SupportPage() {
//   return (
//     <div className="min-h-screen bg-slate-50 text-slate-900 p-6 md:p-12 pt-24 pb-12 pt-64 mt-20">
//       <div className="max-w-3xl mx-auto">
//         <header className="mb-8">
//           <h1 className="text-3xl md:text-4xl font-semibold">Support</h1>
//           <p className="mt-2 text-slate-600">Need help? Reach out using the form below.</p>
//         </header>

//         <section className="bg-white shadow-md rounded-2xl p-6 mb-6">
//           <form className="space-y-4">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <input
//                 placeholder="Your Name"
//                 className="w-full rounded-lg border px-4 py-2"
//               />

//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 className="w-full rounded-lg border px-4 py-2"
//               />
//             </div>

//             <input
//               placeholder="Subject"
//               className="w-full rounded-lg border px-4 py-2"
//             />

//             <textarea
//               placeholder="Describe your issue or question"
//               rows={6}
//               className="w-full rounded-lg border px-4 py-2"
//             />

//             <button
//               type="button"
//               className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 shadow-sm text-white bg-sky-600 hover:bg-sky-700"
//             >
//               Send Message
//             </button>
//           </form>
//         </section>

//         <footer className="text-sm text-slate-500 mt-6">
//           <p>
//             Support Email:{" "}
//             <a className="underline" href="mailto:support@yourdomain.com">
//               support@yourdomain.com
//             </a>
//           </p>
//         </footer>
//       </div>
//     </div>
//   );
// }
"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Inbox, LifeBuoy, Phone } from "lucide-react";
// === Small reusable components ===
const Icon = ({ children }) => (
  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 mt-10" >{children}</div>
);

const categories = [
  { id: "getting-started", title: "Getting started" },
  { id: "account", title: "Account & settings" },
  { id: "advertise", title: "Advertise" },
  { id: "contributors", title: "Contributors" },
  { id: "billing", title: "Billing" },
  { id: "technical", title: "Technical" },
];

const articles = [
  {
    id: 1,
    title: "How to create your first listing",
    excerpt: "Step-by-step guide to publishing your first event or listing on SalentoMe.",
    category: "getting-started",
  },
  {
    id: 2,
    title: "Resetting your password",
    excerpt: "If you forgot your password, follow these steps to recover access to your account.",
    category: "account",
  },
  {
    id: 3,
    title: "Advertise with us: packages & pricing",
    excerpt: "Overview of advertisement packages, targeting, and how to submit a request.",
    category: "advertise",
  },
  {
    id: 4,
    title: "Contributor application process",
    excerpt: "What we look for in contributors, verification, and tips for approval.",
    category: "contributors",
  },
  {
    id: 5,
    title: "Payment methods & invoices",
    excerpt: "Supported payment methods, receipts and where to download invoices.",
    category: "billing",
  },
  {
    id: 6,
    title: "Troubleshooting common errors",
    excerpt: " technical issues reported by users.",
    category: "technical",
  },
];

export default function HelpCenter() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [openArticle, setOpenArticle] = useState(null);

  const filtered = articles.filter((a) => {
    if (activeCategory && a.category !== activeCategory) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
  });

  return (
    // <div className="min-h-screen bg-slate-50 text-slate-900 px-6 md:px-12 py-12 mt-20">
    <div className="min-h-screen bg-slate-50 px-6 py-10 overflow-y-auto mt-10">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Left column: Hero/Search + Featured */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-2xl p-8 shadow-md sticky top-8">
            <h1 className="text-3xl font-semibold mb-2">Help Center</h1>
            <p className="text-slate-600 mb-5">Search articles, browse topics, or contact support.</p>

            <div className="relative">
              <Search className="absolute left-3 top-3 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for answers (e.g. ‘advertise’, ‘refund’)"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-200 focus:border-sky-400"
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3">
              <button
                onClick={() => { setActiveCategory(''); setQuery(''); }}
                className={`text-sm text-slate-700 text-left px-3 py-2 rounded-lg hover:bg-slate-50 ${activeCategory === '' ? 'bg-slate-50' : ''}`}
              >
                All topics
              </button>

              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(c.id)}
                  className={`text-sm text-slate-700 text-left px-3 py-2 rounded-lg hover:bg-slate-50 ${activeCategory === c.id ? 'bg-slate-50 font-semibold' : ''}`}
                >
                  {c.title}
                </button>
              ))}
            </div>

            <div className="mt-6 border-t pt-4 flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <Icon><Inbox size={18} /></Icon>
                <div>
                  <p className="text-sm font-medium">Email Support</p>
                  <a href="mailto:support@salentome.com" className="text-sm text-sky-600 hover:underline">support@salentome.com</a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Icon><LifeBuoy size={18} /></Icon>
                <div>
                  <p className="text-sm font-medium">Request Assistance</p>
                  <p className="text-sm text-slate-500">Open a support ticket and our team will assist.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Icon><Phone size={18} /></Icon>
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-sm text-slate-500">+91 98765 43210 (Mon–Fri, 10–18)</p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Right column: Articles */}
        <div className="lg:col-span-8">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">

            {/* Featured grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {articles.slice(0,2).map((a) => (
                <motion.article key={a.id} whileHover={{ y: -4 }} className="bg-white p-6 rounded-2xl shadow-sm border">
                  <h3 className="text-lg font-semibold mb-1">{a.title}</h3>
                  <p className="text-sm text-slate-600">{a.excerpt}</p>
                </motion.article>
              ))}
            </div>

            {/* Results header */}
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Articles</h2>
              <p className="text-sm text-slate-500">{filtered.length} results</p>
            </div>

            {/* List / Accordion of articles */}
            <div className="space-y-3">
              <AnimatePresence>
                {filtered.map((a) => (
                  <motion.div
                    key={a.id}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="bg-white rounded-xl border overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenArticle(openArticle === a.id ? null : a.id)}
                      className="w-full text-left px-6 py-4 flex items-start justify-between"
                    >
                      <div>
                        <div className="text-sm text-slate-500">{categories.find(c => c.id === a.category)?.title}</div>
                        <div className="mt-1 text-lg font-medium">{a.title}</div>
                        <div className="mt-1 text-sm text-slate-500">{a.excerpt}</div>
                      </div>

                      <div className="ml-6 flex items-center">
                        <div className={`transition-transform ${openArticle === a.id ? 'rotate-180' : ''}`}>
                          <svg className="w-5 h-5 text-slate-400" viewBox="0 0 20 20" fill="none">
                            <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                    </button>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: openArticle === a.id ? 1 : 0 }}
                      className={`px-6 pb-6 ${openArticle === a.id ? 'block' : 'hidden'}`}
                    >
                      <p className="text-sm text-slate-600 leading-relaxed">
                        This is a mock article content area. Replace this with the real article content for:
                        <strong> {a.title}</strong>. You can include images, code blocks, or step-by-step guides here.
                      </p>

                      <div className="mt-4 flex gap-3">
                        <a className="text-sm underline text-sky-600" href="#">Read full article</a>
                        <a className="text-sm text-slate-500" href="mailto:support@salentome.com">Contact support</a>
                      </div>
                    </motion.div>

                  </motion.div>
                ))}
              </AnimatePresence>

              {filtered.length === 0 && (
                <div className="bg-white rounded-xl p-6 text-center text-slate-600">No articles found. Try a different search.</div>
              )}

            </div>

          </motion.div>
        </div>

      </div>
    </div>
  );
}
