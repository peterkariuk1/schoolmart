import Header from "@/components/layout/Header"
import Banner from "@/components/layout/Banner"
import Categories from "@/components/layout/Categories"
import PromoSection from "@/components/layout/PromoSection"
import TopVendors from "@/components/layout/TopVendors"
import SubscriptionBanner from "@/components/layout/SubscriptionBanner"
import Footer from "@/components/layout/Footer"

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Banner />
        <Categories />
        <PromoSection />
        <TopVendors />
        <SubscriptionBanner />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
