import React from 'react'
import TabComponent from '../tab-component/TabComponent'
import ShippingIntro from '../ShippingIntro'
import ShippingHighlight from '../ShippingHighlghts'

const TabCard = () => {
  return (
    <section className="bg-[#4B1D5E] text-white py-12 px-6 md:px-20">
        <TabComponent />
        {/* <ShippingIntro /> */}
    </section>
  )
}

export default TabCard