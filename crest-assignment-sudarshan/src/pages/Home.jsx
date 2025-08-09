import ShippingHighlight from "../components/ShippingHighlghts";
import ShippingIntro from "../components/ShippingIntro";
import TabCard from "../components/tab-card/TabCard";
import TabComponent from "../components/tab-component/TabComponent";

const Home = () => {
  return (
    <div>
      <main className="mx-auto ">
        <TabCard />
        <ShippingHighlight />
      </main>
    </div>
  );
};

export default Home;
