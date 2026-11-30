"use client";

import { useState } from "react";
import { IoDocumentTextSharp } from "react-icons/io5";
import { RiPlantFill } from "react-icons/ri";
import { FaHandshake } from "react-icons/fa";
import { BsChevronDown } from "react-icons/bs";
import { startCheckout, BillingPlan } from "@/lib/stripe";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { openModal } from "@/redux/modalSlice";
import Footer from "@/components/home/Footer";

const plans: { id: BillingPlan; title: string; price: string; note: string }[] = [
  { id: "yearly", title: "Premium Plus Yearly", price: "$99.99/year", note: "7-day free trial included" },
  { id: "monthly", title: "Premium Monthly", price: "$9.99/month", note: "No trial included" },
];

const faqs = [
  {
    q: "How does the free 7-day trial work?",
    a: "Start the yearly plan and you get full access for 7 days before you're charged. Cancel any time during the trial and you won't pay anything.",
  },
  {
    q: "Can I switch subscriptions from monthly to yearly, or yearly to monthly?",
    a: "Yes. You can change plans at any time; the new plan starts when your current billing period ends.",
  },
  {
    q: "What's included in the Premium plan?",
    a: "Premium gives you unlimited access to every book summary in text and audio, including all titles marked Premium.",
  },
  {
    q: "Can I cancel during my trial or subscription?",
    a: "Yes. Cancel whenever you like and you keep access until the end of the period you've already paid for.",
  },
];

export default function ChoosePlanPage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const [selected, setSelected] = useState<BillingPlan>("yearly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheckout = async () => {
    if (!user.uid) {
      dispatch(openModal());
      return;
    }
    setError("");
    setLoading(true);
    try {
      await startCheckout(user.uid, selected);
    } catch (err) {
      console.error(err);
      setError("Couldn't start checkout. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="plan">
      <div className="plan__header--wrapper">
        <div className="plan__header">
          <div className="plan__title">Get unlimited access to many amazing books to read</div>
          <div className="plan__sub--title">Turn ordinary moments into amazing learning opportunities</div>
          <figure className="plan__img--mask">
            <img src="/assets/pricing-top.png" alt="pricing" />
          </figure>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="plan__features--wrapper">
            <div className="plan__features">
              <figure className="plan__features--icon">
                <IoDocumentTextSharp />
              </figure>
              <div className="plan__features--text">
                <b>Key ideas in few min</b> with many books to read
              </div>
            </div>
            <div className="plan__features">
              <figure className="plan__features--icon">
                <RiPlantFill />
              </figure>
              <div className="plan__features--text">
                <b>3 million</b> people growing with Summarist everyday
              </div>
            </div>
            <div className="plan__features">
              <figure className="plan__features--icon">
                <FaHandshake />
              </figure>
              <div className="plan__features--text">
                <b>Precise recommendations</b> collections curated by experts
              </div>
            </div>
          </div>

          <div className="section__title">Choose the plan that fits you</div>

          {plans.map((plan, i) => (
            <div key={plan.id}>
              <div
                className={`plan__card ${selected === plan.id ? "plan__card--active" : ""}`}
                onClick={() => setSelected(plan.id)}
              >
                <div className="plan__card--circle">
                  {selected === plan.id && <div className="plan__card--dot" />}
                </div>
                <div>
                  <div className="plan__card--title">{plan.title}</div>
                  <div className="plan__card--price">{plan.price}</div>
                  <div className="plan__card--text">{plan.note}</div>
                </div>
              </div>
              {i === 0 && (
                <div className="plan__card--separator">
                  <div className="plan__separator">or</div>
                </div>
              )}
            </div>
          ))}

          <div className="plan__card--cta">
            <button className="btn plan__btn" onClick={handleCheckout} disabled={loading}>
              {loading ? (
                <span className="auth__spinner" />
              ) : selected === "yearly" ? (
                "Start your free 7-day trial"
              ) : (
                "Start your first month"
              )}
            </button>
            {error && <div className="auth__error">{error}</div>}
            <div className="plan__disclaimer">
              {selected === "yearly"
                ? "Cancel your trial at any time before it ends, and you won't be charged."
                : "30-day money back guarantee, no questions asked."}
            </div>
          </div>

          <div className="faq__wrapper">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div className="accordion__card" key={faq.q}>
                  <button
                    className="accordion__header"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <div className="accordion__title">{faq.q}</div>
                    <BsChevronDown
                      className={`accordion__icon ${isOpen ? "accordion__icon--rotate" : ""}`}
                    />
                  </button>
                  <div className={`accordion__collapse ${isOpen ? "accordion__collapse--open" : ""}`}>
                    <div className="accordion__body">{faq.a}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
