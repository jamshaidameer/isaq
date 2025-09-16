import Image from "next/image";
import Navbar from "../components/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
      <Navbar />
      <div className="mt-20 flex flex-col items-center">
        <Image
          src="/profile.jpg"
          alt="پروفائل"
          width={200}
          height={200}
          className="rounded-full shadow-lg mb-6"
        />
        <h1 className="text-4xl font-bold mb-4">میری ویب سائٹ پر خوش آمدید</h1>
        <p className="text-center max-w-xl mb-6">
          میں ایک پروفیشنل ویب ڈویلپر ہوں۔ ذیل میں میری خدمات اور پروجیکٹس دیکھیں۔
        </p>
      </div>
    </div>
  );
}
