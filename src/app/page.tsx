import Image from "next/image";
import styles from "./page.module.css";
import Hero from "@/components/Hero";
import ProductAgent from "@/components/ProductAgent";
import Description from "@/components/Description";
// import MainContent from "@/components/MainContent";

export default function Home() {
  return (
    <div className="">
      <Hero/>
      {/* <MainContent/> */}
      <ProductAgent/>
      <Description/>
    </div>
  );
}
