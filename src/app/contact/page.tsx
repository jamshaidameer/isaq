import Image from "next/image";
import Navbar from "../components/Navbar";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <Navbar />
      <div className="mt-20 flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-6">رابطہ کریں</h1>
        <Image
          src="/www.jpg"
          alt="رابطہ"
          width={300}
          height={200}
          className="rounded shadow-lg mb-6"
        />
        <p className="max-w-xl text-center mb-6">
          آپ مجھے ای میل کر سکتے ہیں <span className="text-blue-400">jamshaidameer@gmail.com</span>  
          یا فون پر رابطہ کریں <span className="text-green-400">03247739442</span>۔
        </p>
      </div>
    </div>
  );
}
