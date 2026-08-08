"use client";

import { useState } from "react";
import Container from "@/Components/UI/Container";
import { faqCategories } from "@/data/faq";

export default function FAQ() {
  const [openKey, setOpenKey] = useState<string | null>(null);

  const toggleFAQ = (key: string) => {
    setOpenKey((current) => (current === key ? null : key));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-gray-50 py-20 sm:py-24"
    >
      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Frequently Asked Questions
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
            Have Questions?
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            Find answers to common questions about our enterprise learning
            solutions.
          </p>
        </div>

        {/* Categories */}
        <div className="mx-auto mt-14 max-w-4xl space-y-12">
          {faqCategories.map((category) => (
            <div key={category.title}>
              <h3 className="mb-5 text-2xl font-bold text-gray-950">
                {category.title}
              </h3>

              <div className="space-y-3">
                {category.items.map((item, index) => {
                  const key = `${category.title}-${index}`;
                  const isOpen = openKey === key;

                  return (
                    <div
                      key={key}
                      className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFAQ(key)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                      >
                        <span className="font-semibold text-gray-950">
                          {item.question}
                        </span>

                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl text-blue-600 transition-transform duration-300 ${
                            isOpen ? "rotate-45" : ""
                          }`}
                        >
                          +
                        </span>
                      </button>

                      <div
                        className={`grid transition-all duration-300 ${
                          isOpen
                            ? "grid-rows-[1fr]"
                            : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="border-t border-gray-100 px-6 py-5 leading-7 text-gray-600">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}