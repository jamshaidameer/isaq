import Image from "next/image";
import Navbar from "../components/Navbar";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <Navbar />
      <div className="mt-20 flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-6">میری خدمات</h1>
        <Image
          src="/sss.jpg"
          alt="خدمات"
          width={300}
          height={200}
          className="rounded shadow-lg mb-6"
        />
        <p className="max-w-xl text-center mb-6">
          میں ویب ڈویلپمنٹ کی خدمات فراہم کرتا ہوں، جیسے کہ فرنٹ اینڈ اور بیک اینڈ ڈویلپمنٹ،
          UI/UX ڈیزائن، اور ویب سائٹ کی بہتر کارکردگی۔ آپ کی آن لائن موجودگی مضبوط بنانا میرا مقصد ہے۔
        </p>
      </div>
    </div>
  );
}
