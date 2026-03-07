export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Welcome to the Thesis Project</h1>
      <p className="mt-2 text-gray-600">Testing REST and GraphQL Parity</p>

      <button className="primary">Ini untuk warna primary aplikasi</button>
      <button className="secondary">Ini untuk warna primary aplikasi</button>
      
      <div className="mt-8 p-4 bg-gray-100 rounded-lg">
        <p>Current Backend Status: <span className="text-green-600">Checking...</span></p>
      </div>
    </div>
  );
}