export default function Home() {
  return (
    <div className="text-center p-10 font-bengali">
      <h1 className="text-4xl text-teal-700">Noorverse</h1>
      <p className="mt-4 text-lg text-gray-600">আলোর পথে জ্ঞান ও অনুভূতির যাত্রা</p>
      <div className="mt-10 space-y-4">
        <a href="/poetry" className="block text-blue-500">📜 কবিতা</a>
        <a href="/islamic" className="block text-green-500">🕌 ইসলামিক</a>
        <a href="/education" className="block text-purple-500">📘 শিক্ষা</a>
      </div>
    </div>
  );
}