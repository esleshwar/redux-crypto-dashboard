import Header from "../src/components/Header";
import Layout from "../src/components/Layout";
import LineChart from "../src/components/LineChart";
import PieChart from "../src/components/PieChart";
import ExchangeForm from "../src/components/ExchangeForm";
import MarketCapList from "../src/components/MarketCapList";

export default function Dashboard() {
  return (
    <>
      <Header />
      <Layout>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <LineChart />
            <ExchangeForm />
          </div>
          <div className="space-y-6">
            <PieChart />
            <MarketCapList />
          </div>
        </div>
      </Layout>
    </>
  );
}