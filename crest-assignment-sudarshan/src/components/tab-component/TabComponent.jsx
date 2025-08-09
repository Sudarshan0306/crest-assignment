import { useState } from "react";
import ShippingHighlight from "../ShippingHighlghts";
import ShippingIntro from "../ShippingIntro";

const tabsData = [
  {
    title: "Ship Pros",
    content: <ShippingIntro />,
  },
  {
    title: "Lower Rates",
    content: "Here you would list features of the app or platform.",
  },
  {
    title: "E-commerce Network",
    content: "This could contain a contact form or contact information.",
  },
  {
    title: "Easy Connection",
    content: "This could contain a contact form or contact information.",
  },
];

const TabComponent = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="">
      <div className="flex gap-4 mb-4 bg-white p-4 rounded-lg shadow-md justify-center items-center text-gray-600 w-fit flex justify-self-center">
        {tabsData.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`pb-2 ${activeTab === index ? "border-blue-600 text-blue-600 bg-gray-100 rounded-lg p-2 shadow-sm" : "text-gray-600"}`}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <div className="text-white-700 text-center bg-[#4B1D5E] p-6 rounded-lg shadow-md">
        {tabsData[activeTab].content}
      </div>
    </div>
  );
};

export default TabComponent;
