const TestSimple = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      <div className="text-center text-white p-8 bg-black/50 rounded-2xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Test Component Working
        </h1>
        <p className="text-xl md:text-2xl mb-6">
          If you can see this, components are loading properly
        </p>
        <div className="bg-blue-600 text-white px-8 py-3 rounded-full">
          Working Button
        </div>
      </div>
    </section>
  );
};

export default TestSimple;
