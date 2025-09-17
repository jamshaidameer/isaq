import Image from "next/image";
import Navbar from "../components/Navbar";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <Navbar />
      <div className="mt-20 flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-6">میرے بارے میں</h1>
        <Image
          src="/aaa.jpg"
          alt="تعارف"
          width={300}
          height={200}
          className="rounded shadow-lg mb-6"
        />
        <p className="max-w-xl text-center mb-6">
          میں ایک پرجوش ویب ڈویلپر ہوں جو جدید ویب ایپلیکیشنز بنانے میں مہارت رکھتا ہوں۔
          مجھے پیچیدہ مسائل کو سادہ اور خوبصورت ڈیزائن میں تبدیل کرنا پسند ہے۔
        </p>
      </div>
    </div>
  );
}
