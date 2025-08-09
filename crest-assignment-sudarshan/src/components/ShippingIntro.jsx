import center_img from "../assets/center_img.png";
import ShippingHighlight from "./ShippingHighlghts";

const ShippingIntro = () => {
  return (
    <>
      <section className="bg-[#4B1D5E] text-white py-12 px-6 md:px-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <img
              src={center_img}
              alt="Shipping Support"
              className="rounded-lg shadow-lg w-full max-w-md"
            />
          </div>

          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Receive Support from <br />
              Ship Cause Pros
            </h2>
            <p className="text-lg mb-4 leading-relaxed text-gray-200">
              With our concierge shipping services, you don’t have to be a
              specialist in shipping, your assigned shipping liaison becomes an
              extension of your team. You will be assigned a dedicated concierge
              service representative to assist you with any questions or
              concerns you or your customers may have throughout the entirety of
              the shipping process.
            </p>
            <p className="text-lg mb-6 leading-relaxed text-gray-200">
              Your liaison can assist with any claims, supply orders, rerouting
              of packages and last-minute address changes.
            </p>
            <a
              href="#"
              className="text-orange-400 font-semibold hover:underline"
            >
              Learn more about the benefits of a live liaison →
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default ShippingIntro;
