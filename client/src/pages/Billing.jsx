import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { ServerUrl } from "../App";

function Billing({ user, setUser }) {

  const navigate = useNavigate();


  // Redirect user if assistant setup is incomplete
  useEffect(() => {
    if (user && !user.isSetupComplete) {
      toast.error("Setup your assistant first");
      navigate("/builder");
    }
  }, [user, navigate]);


  // Check whether Pro plan is actually active
  const isProActive =
    user?.plan === "pro" &&
    user?.proExpiresAt &&
    new Date(user.proExpiresAt) > new Date();


  // Remaining free messages
  const remainingMessages = Math.max(
    0,
    (user?.requestLimit || 0) - (user?.totalMessages || 0)
  );


  // Remaining Pro days
  const remainingDays = isProActive
    ? Math.max(
        0,
        Math.ceil(
          (new Date(user.proExpiresAt) - new Date()) /
            (1000 * 60 * 60 * 24)
        )
      )
    : 0;


  // Razorpay payment
  const handlePay = async () => {
    try {

      const res = await axios.post(
        ServerUrl + "/api/billing/order",
        { plan: "pro" },
        { withCredentials: true }
      );


      if (!res.data.success) {
        toast.error(res.data.message || "Unable to create order");
        return;
      }


      const order = res.data.order;


      const options = {

        key: import.meta.env.VITE_RAZORPAY_KEY_ID,

        amount: order.amount,

        currency: order.currency,

        name: "VoxifyAI",

        description: "Pro Plan - 3 Months",

        order_id: order.id,


        handler: async (response) => {

          try {

            const verifyRes = await axios.post(
              ServerUrl + "/api/billing/verify",
              response,
              { withCredentials: true }
            );


            if (verifyRes.data.success) {

              toast.success("Payment Successful");

              // Update user immediately
              setUser(verifyRes.data.user);

            } else {

              toast.error(
                verifyRes.data.message || "Payment verification failed"
              );

            }

          } catch (error) {

            console.log("Verification error:", error);

            toast.error("Payment verification failed");

          }
        },


        theme: {
          color: "#7c3aed",
        },
      };


      const razorpay = new window.Razorpay(options);

      razorpay.open();


    } catch (error) {

      console.log("Payment error:", error);

      toast.error(
        error.response?.data?.message || "Payment Failed"
      );

    }
  };


  return (

    <div className="min-h-screen bg-[#f7f8fc] px-4 py-10">

      <div className="max-w-5xl mx-auto">

        {/* Header */}

        <div className="mb-8">

          <h2 className="text-3xl font-bold text-[#081028]">
            Billing & Subscription
          </h2>

          <p className="text-gray-500 mt-1">
            Manage your AI assistant plan and usage.
          </p>

        </div>


        {/* ============================= */}
        {/* CURRENT PLAN INFORMATION */}
        {/* ============================= */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">


          {/* Current Plan */}

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">

            <p className="text-sm text-gray-400">
              Current Plan
            </p>

            <h2 className="text-xl font-bold text-[#081028] mt-1 capitalize">

              {isProActive ? "Pro" : "Free"}

            </h2>

          </div>


          {/* Gemini Status */}

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">

            <p className="text-sm text-gray-400">
              Gemini Status
            </p>

            <h2
              className={`text-xl font-bold mt-1 capitalize
                ${
                  user?.geminiStatus === "active"
                    ? "text-emerald-600"
                    : user?.geminiStatus === "invalid"
                    ? "text-red-500"
                    : "text-amber-500"
                }
              `}
            >
              {user?.geminiStatus}
            </h2>

          </div>


          {/* Expiry / Messages */}

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">

            <p className="text-sm text-gray-400">

              {isProActive
                ? "Plan Expiry"
                : "Messages Left"}

            </p>


            <h2 className="text-xl font-bold text-[#081028] mt-1">

              {isProActive
                ? `${remainingDays} Days`
                : remainingMessages}

            </h2>

          </div>

        </div>



        {/* ============================= */}
        {/* PLANS */}
        {/* ============================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">


          {/* ============================= */}
          {/* FREE PLAN */}
          {/* ============================= */}

          <div className="bg-white rounded-3xl p-8 border border-gray-300 shadow-sm">

            <h2 className="text-2xl font-bold text-[#081028]">
              Free Plan
            </h2>


            <h3 className="text-5xl font-bold mt-5 text-[#081028]">
              ₹ 0
            </h3>


            <ul className="mt-6 space-y-4 text-gray-600">

              <li>200 AI Messages</li>

              <li>Voice Assistant</li>

              <li>Navigation Support</li>

              <li>Basic Customization</li>

            </ul>

          </div>



          {/* ============================= */}
          {/* PRO PLAN */}
          {/* ============================= */}

          <div className="bg-gradient-to-r from-purple-600 to-emerald-600 rounded-3xl p-8 text-white shadow-lg">

            <h2 className="text-2xl font-bold text-[#081028]">
              Pro Plan
            </h2>


            <h3 className="text-5xl font-bold mt-5 text-[#081028]">
              ₹ 699
            </h3>


            <p className="mt-2 opacity-80">
              3 Months Access
            </p>


            <ul className="mt-6 space-y-4 opacity-90">

              <li>Unlimited AI Messages</li>

              <li>Advance AI Voice Assistant</li>

              <li>Priority Performance</li>

              <li>Unlimited Navigation</li>

              <li>Premium Support</li>

            </ul>


            {/* ============================= */}
            {/* UPGRADE BUTTON */}
            {/* ============================= */}

            <button
              onClick={handlePay}
              disabled={isProActive}
              className={`mt-8 h-14 w-full rounded-2xl font-semibold transition ${
                isProActive
                  ? "bg-emerald-200 text-black cursor-default"
                  : "bg-white text-[#081028] cursor-pointer hover:bg-gray-100"
              }`}
            >

              {isProActive
                ? "Active Plan"
                : "Upgrade Now"}

            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Billing;